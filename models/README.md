# Model artifacts

The trained model is intentionally not committed to Git because model files are large.

Create it locally with:

```bash
python scripts/create_dataset.py
python scripts/train_model.py --output-dir models/skillbridge-flan-t5-small
```

For deployment, upload this directory to a model registry such as Hugging Face Hub and set the API's `MODEL_PATH` environment variable to that model identifier.
