{
  description = "Portfolio dev environment (Node, pnpm)";

  inputs.nixpkgs.url = "github:NixOS/nixpkgs/nixpkgs-unstable";

  outputs = { self, nixpkgs }:
    let
      systems = [ "x86_64-linux" "aarch64-linux" "x86_64-darwin" "aarch64-darwin" ];
      forAllSystems = f:
        nixpkgs.lib.genAttrs systems (system: f nixpkgs.legacyPackages.${system});
    in
    {
      devShells = forAllSystems (pkgs: {
        default = pkgs.mkShell {
          packages = with pkgs; [
            nodejs_22   # Astro 7 needs a recent Node 22; check with `node -v` (see README)
            pnpm
            git
            nixpkgs-fmt
          ];

          shellHook = ''
            export ASTRO_TELEMETRY_DISABLED=1
            echo "portfolio dev shell: node $(node -v), pnpm $(pnpm -v)"
          '';
        };
      });

      formatter = forAllSystems (pkgs: pkgs.nixpkgs-fmt);
    };
}
