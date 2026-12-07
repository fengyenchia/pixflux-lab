export function Footer() {
  return (
    <footer className="mt-auto border-t py-6">
      <div className="page-container flex items-end justify-between">
        <div className="space-y-1">
          <p className="text-sm font-medium text-foreground">
            PixFlux{" "}
            <span className="font-normal text-muted-foreground">Lab</span>
          </p>
          <p className="text-xs text-muted-foreground">Pixels in motion.</p>
        </div>
        <p className="text-xs text-muted-foreground">© 2026 PixFlux Lab.</p>
      </div>
    </footer>
  );
}
