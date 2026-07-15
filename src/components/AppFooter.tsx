export function AppFooter() {
  return (
    <footer className="mt-16 border-t border-border/60 bg-secondary/40">
      <div className="mx-auto max-w-6xl px-4 py-8 text-sm text-muted-foreground">
        <p className="font-medium text-foreground">SkillBridge AI</p>
        <p className="mt-1 max-w-2xl">
          SkillBridge provides educational guidance, not guaranteed career or academic
          outcomes. This prototype uses a fine-tuned FLAN-T5-small model served by a
          FastAPI endpoint.
        </p>
        <p className="mt-3 text-xs">
          © {new Date().getFullYear()} SkillBridge AI · Demonstration prototype
        </p>
      </div>
    </footer>
  );
}
