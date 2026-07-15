#!/usr/bin/env python3
"""Fine-tune FLAN-T5-small on SkillBridge synthetic recommendation examples."""
import argparse
import json
from pathlib import Path

from datasets import Dataset
from transformers import (
    AutoModelForSeq2SeqLM,
    AutoTokenizer,
    DataCollatorForSeq2Seq,
    Seq2SeqTrainer,
    Seq2SeqTrainingArguments,
)

SYSTEM = """You are SkillBridge AI, a responsible educational recommender. Return ONLY valid JSON with exactly these keys: priority_gap, why_it_matters, recommendations, weekly_plan, responsibility_note. Choose the most important low-confidence skill for the career goal. Recommend 3 diverse activities. The total weekly_plan duration must not exceed the user's weekly time budget. Never invent URLs."""


def load_jsonl(path: str) -> list[dict]:
    with open(path, encoding="utf-8") as handle:
        return [json.loads(line) for line in handle if line.strip()]


def main() -> None:
    parser = argparse.ArgumentParser()
    parser.add_argument("--data", default="data/raw/skillbridge_sft.jsonl")
    parser.add_argument("--base-model", default="google/flan-t5-small")
    parser.add_argument("--output-dir", default="models/skillbridge-flan-t5-small")
    parser.add_argument("--epochs", type=int, default=3)
    parser.add_argument("--batch-size", type=int, default=4)
    parser.add_argument("--learning-rate", type=float, default=5e-5)
    parser.add_argument("--seed", type=int, default=42)
    args = parser.parse_args()

    records = load_jsonl(args.data)
    rows = [
        {
            "source": f"{SYSTEM}\n\nLearner profile:\n{json.dumps(r['input'], sort_keys=True)}\n\nJSON response:",
            "target": json.dumps(r["output"], ensure_ascii=False),
        }
        for r in records
    ]
    dataset = Dataset.from_list(rows).train_test_split(test_size=0.15, seed=args.seed)
    tokenizer = AutoTokenizer.from_pretrained(args.base_model)
    model = AutoModelForSeq2SeqLM.from_pretrained(args.base_model)

    def tokenize(batch):
        model_inputs = tokenizer(batch["source"], max_length=512, truncation=True)
        labels = tokenizer(text_target=batch["target"], max_length=420, truncation=True)
        model_inputs["labels"] = labels["input_ids"]
        return model_inputs

    tokenized = dataset.map(tokenize, batched=True, remove_columns=["source", "target"])
    training_args = Seq2SeqTrainingArguments(
        output_dir=args.output_dir,
        learning_rate=args.learning_rate,
        per_device_train_batch_size=args.batch_size,
        per_device_eval_batch_size=args.batch_size,
        num_train_epochs=args.epochs,
        weight_decay=0.01,
        eval_strategy="epoch",
        save_strategy="epoch",
        logging_steps=10,
        predict_with_generate=True,
        generation_max_length=420,
        load_best_model_at_end=True,
        metric_for_best_model="eval_loss",
        greater_is_better=False,
        report_to="none",
        seed=args.seed,
    )
    trainer = Seq2SeqTrainer(
        model=model,
        args=training_args,
        train_dataset=tokenized["train"],
        eval_dataset=tokenized["test"],
        data_collator=DataCollatorForSeq2Seq(tokenizer=tokenizer, model=model),
        processing_class=tokenizer,
    )
    trainer.train()
    trainer.save_model(args.output_dir)
    tokenizer.save_pretrained(args.output_dir)
    Path(args.output_dir, "training_metadata.json").write_text(
        json.dumps(vars(args), indent=2), encoding="utf-8"
    )
    print(f"Saved fine-tuned model to {args.output_dir}")


if __name__ == "__main__":
    main()
