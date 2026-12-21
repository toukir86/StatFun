# Contributing to StatFun

Choose an existing issue or describe the proposed change. For a new statistical method, include its assumptions, a worked example and a reference for the formula.

1. Fork the repository, create a branch and follow the [local setup](README.md#run-locally).
2. Change the relevant HTML file. The main calculators are entries in the tools array in statfun.html.
3. Add a regression test in tests/statistics.test.mjs. Derive the expected answer independently and document rounding. For simulations, test an invariant or a deterministic boundary.
4. Run `node --test`. Check the changed page on a narrow screen and with a keyboard. Try an invalid value and confirm that the next valid input works.
5. Update CHANGELOG.md under Unreleased. Open a pull request summarizing the change, test results, assumptions and any visible differences.

Use only synthetic examples. Never post confidential datasets, credentials or personal identifiers. Report suspected security issues privately to the maintainer through the portfolio contact form.

Contribute only material you can share under the project's MIT license. Identify third-party dependencies and their licenses.
