# GenLayer Consensus Lens

Consensus Lens turns the spinner system into a real Intelligent Contract workflow: users submit a public source and a claim, the contract fetches the source natively, an LLM evaluates it, validators independently repeat the analysis, and only a consensus-backed result is written to contract state.

## Quality-bar fit

- **Trust problem:** source-grounded verification of AI claims.
- **Live/authoritative data:** the Intelligent Contract fetches the submitted source during execution.
- **Real Intelligent Contract:** `verify_source()` uses GenLayer web access, LLM execution and the Equivalence Principle.
- **Real frontend call:** Next.js uses `genlayer-js` with an injected wallet provider and signs a real transaction.
- **Full lifecycle:** UI polls transaction status and consensus rounds, then checks execution success before reading state.
- **Distinct frontend:** the three spinners are semantic transaction-state indicators, not decorative loaders.

## Run

1. Install GenLayer CLI and Python 3.12+.
2. Deploy `contracts/consensus_lens.py` with `genlayer deploy --contract contracts/consensus_lens.py`.
3. Copy `frontend/.env.example` to `frontend/.env.local` and set the deployed address.
4. `cd frontend && npm install && npm run dev`.
5. Connect a wallet and run a verification.

Before deployment, run `genvm-lint check contracts/consensus_lens.py`. Run direct tests with `pytest tests/direct -v`. Full web/LLM consensus should be exercised against GenLayer Studio or a testnet.

The contract intentionally stores only the latest source, claim, verdict, score, reasoning and verification count; raw web pages are not persisted on-chain. Web content is fenced as untrusted material in the LLM prompt to reduce prompt-injection risk. Validators independently fetch and analyze the source and require the substantive verdict to match.


## Spinner asset review

The submission includes three standalone SVG loaders in `assets/`:

- `neural-consensus.svg` — strengthened node/link geometry for reliable 24px rendering.
- `intelligent-layers.svg` — layered geometry with dark keylines behind neon strokes.
- `consensus-pulse.svg` — contrast-safe central core and ring keylines for light backgrounds.
- `index.html` — visual QA sheet showing all three loaders at 24px, 64px and 128px on light and dark surfaces.

All standalone SVGs embed their animation keyframes and include `prefers-reduced-motion: reduce`. The application spinners use the same geometry and contrast treatment.
