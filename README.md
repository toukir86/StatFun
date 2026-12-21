# StatFun

[Try StatFun](https://toukir86.github.io/statfun.html) · [Validation tests](tests/statistics.test.mjs) · [Contribute](CONTRIBUTING.md) · [Release history](CHANGELOG.md)

StatFun is a browser-based toolkit for learning statistics and planning research. Explore 28 calculators and simulations, then use the four companion pages to plan a study, analyse data, explore sampling or prepare references.

![StatFun data visualizer showing eight observations with mean 18.25](docs/statfun.png)

## Try a five-minute experiment

Open [Sampling Lab](https://toukir86.github.io/sampling-lab.html). Choose the right-skewed population and draw 1,000 samples of size 1. Repeat with size 30. Compare the spread of the two histograms. The sample means should cluster more tightly around the gold line as sample size grows.

![Sampling Lab with a histogram of 1,000 sample means and the theoretical standard error](docs/sampling-lab.png)

## Choose a tool

| Question | Where to start |
| --- | --- |
| How likely is a shared birthday in a class of 23? | Search for Birthday paradox in [StatFun](https://toukir86.github.io/statfun.html). |
| How precise is a prevalence estimate? | Try Wilson interval with the observed count and sample size. |
| How many participants should I recruit? | Enter your assumptions in the [sample size planner](https://toukir86.github.io/study-planner.html). |
| What patterns appear in my CSV? | Review missing values and analysis options in [Data Lab](https://toukir86.github.io/data-lab.html). |
| Can I export a bibliography? | Paste one DOI per line in the [Reference Generator](https://toukir86.github.io/reference-generator.html) and download Word output. |

## Run locally

Download or clone this repository. From its root, run `python -m http.server 8000 --bind 127.0.0.1` and open [localhost](http://127.0.0.1:8000/). No build step is required. The live links above point to the original portfolio deployment, which can differ from this copy.

Data Lab downloads Pyodide and analysis packages. Reference generation uses external citation styles, citeproc-js and docx. Source lookups send search terms or identifiers to external services including Crossref, DataCite and Europe PMC. Fonts load from Google Fonts. Use synthetic data for demonstrations and check results against your study design.

## Validation and maintenance

Run `node --test` with Node.js 22 or 24. The suite exercises all 28 default examples, 18 calculation benchmarks and four invalid inputs. It does not validate every Data Lab analysis, external lookup or browser interaction. GitHub Actions runs the same tests on pushes and pull requests.

Maintained by [Syed Toukir Ahmed Noor](https://github.com/toukir86). See [usage evidence](docs/impact.md) and the [MIT license](LICENSE). Third-party services, libraries, fonts and citation styles retain their own terms.
