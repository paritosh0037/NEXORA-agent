"""
Evaluate all tasks — runs every task through the environment with a given agent
and produces a summary report.

Usage:
    export HF_TOKEN="hf_your_token_here"
    python -m scripts.evaluate
"""

import asyncio
import sys

from scripts.run_baseline import run_baseline


async def main():
    print("=" * 60)
    print("  OpenEnv Email Triage — Full Evaluation")
    print("=" * 60)

    results = await run_baseline()

    total_score = 0.0
    print("\n" + "=" * 60)
    print("  EVALUATION RESULTS")
    print("=" * 60)

    for r in results:
        emoji = "🟢" if r["score"] >= 0.8 else "🟡" if r["score"] >= 0.5 else "🔴"
        print(f"  {emoji} {r['task_name']:30s}  Score: {r['score']:.4f}  ({r['total_steps']} steps)")
        total_score += r["score"]

    avg = total_score / len(results) if results else 0.0
    print("-" * 60)
    print(f"  {'AVERAGE SCORE':30s}  {avg:.4f}")
    print("=" * 60)


if __name__ == "__main__":
    asyncio.run(main())
