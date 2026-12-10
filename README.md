# dsh-zig-oracle

[![DOI](https://zenodo.org)](https://doi.org/10.5281/zenodo.24989884)

**Zig 0.14+ Compiler & Out-of-Memory (OOM) Leak Verifier Tool for DeepSeek Harness (`dsh`)**

Built on the **Architectural Callusing** framework ([Zenodo Preprint](https://doi.org/10.5281/zenodo.24989884)) by Islam Ajlan:
- **Exhaustive OOM Sweep:** Runs `std.testing.FailingAllocator` across every dynamic allocation index wrapped in `GeneralPurposeAllocator` leak detection, returning a dense `J in [0.0, 1.0]` score.

## Install
```bash
git clone https://github.com{GH_USER}/dsh-zig-oracle ~/.dsh/plugins/dsh-zig-oracle
cd ~/.dsh/plugins/dsh-zig-oracle && npm install && npx tsc
```
