---
title: "Data Analysis · Probability Theory"
dek: "A single coin flip is unpredictable. Ten thousand flips give an almost exact 50%. Probability is the mathematics of that predictability in aggregate."
ten: "A thousand people take a test for a rare illness. One person has it. The test is right 99 times out of 100. It finds the ill person. But it is also wrong about ten of the healthy ones. So eleven people hear 'you have it', and only one of them does. If you are one of the eleven, do not panic yet. Count the people, and the riddle goes away."
try: "Throw two dice thirty times and make a pile of beans for each total. Seven gets the biggest pile, because six different throws make a seven and only one makes a twelve."
mins: 12
quiz:
- q: "The illness is ten times more common, 1 in 100. How sure is a positive test now?"
  a: "50%. For 1000 people that is about 10 real cases and 10 false alarms."
- q: "Two events cannot both happen. Are they independent?"
  a: "No, they are as dependent as can be: if one happens you know that the other did not."
- q: "Why does $`1/n`$ appear when the weights of a network are set up?"
  a: "A neuron adds n terms and variances add. With a variance of $`1/n`$ for each weight the sum keeps the size of its inputs."
src: [kreyszig, blitz, glorot, heinit]
---

Follows Kreyszig sections 24.1–24.9. Read first: sums and integrals.

## The idea

Probability turns uncertainty into numbers you can calculate with. The chapter has three layers:

1. **Describe data**: averages, spread, histograms, boxplots.
2. **Model chance**: events, probability rules, conditional probability, Bayes' theorem, counting.
3. **Random variables & distributions**: binomial, Poisson, hypergeometric, normal, and their means and variances.

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="../../assets/figures/ch24-distributions-lln-dark.svg">
    <img alt="Left: Binomial(20, 0.3) and Poisson(6) bar charts with the normal approximation curve, all with similar bell shapes. Middle: the standard normal density with 1, 2 and 3 sigma bands and brackets labelled 68.3, 95.4 and 99.7 percent. Right: running averages of four sequences of coin flips converging to 0.5 inside a shrinking 1/√n band." src="../../assets/figures/ch24-distributions-lln-light.svg" width="100%">
  </picture>
</p>

<div class="lab" data-lab="thousand"></div>

## How it fits together

```mermaid
flowchart LR
    D["Data (§24.1):<br/>mean · median · quartiles · s²"] --> E["Experiments & events (§24.2)"]
    E --> P["Probability axioms (§24.3):<br/>addition · conditional · Bayes"]
    P --> C["Counting (§24.4):<br/>permutations · combinations"]
    P --> RV["Random variables (§24.5):<br/>pmf · pdf · CDF"]
    RV --> MV["Mean & variance (§24.6)"]
    MV --> DD["Discrete (§24.7):<br/>binomial · Poisson · hypergeometric"]
    MV --> ND["Normal (§24.8)"]
    MV --> JD["Several variables (§24.9):<br/>joint · covariance · independence"]
```

## Section by section

| § | Idea | Key formula |
|---|---|---|
| 24.1 | **Data representation, average, spread** | $`\bar x = \frac1n\sum x_j`$, $`\ s^2 = \frac{1}{n-1}\sum (x_j - \bar x)^2`$ |
| 24.2 | **Experiments, outcomes, events** | sample space $`S`$, events as subsets, $`A\cup B`$, $`A\cap B`$, $`A^c`$ |
| 24.3 | **Probability**: axioms, addition rule, conditional probability, independence | $`P(A\mid B) = \frac{P(A\cap B)}{P(B)}`$ |
| 24.4 | **Permutations & combinations** | $`\binom{n}{k} = \frac{n!}{k!(n-k)!}`$; Stirling: $`n! \approx \sqrt{2\pi n}\,(n/e)^n`$ |
| 24.5 | **Random variables, distributions** | $`F(x) = P(X \le x)`$; $`\ f = F'`$ |
| 24.6 | **Mean & variance** | $`\mu = E[X]`$, $`\ \sigma^2 = E[X^2] - \mu^2`$ |
| 24.7 | **Binomial, Poisson, hypergeometric** | see table below |
| 24.8 | **Normal distribution** | $`Z = \frac{X - \mu}{\sigma} \sim N(0, 1)`$ |
| 24.9 | **Several random variables**: joint and marginal distributions, covariance | $`\operatorname{Var}(X+Y) = \operatorname{Var}X + \operatorname{Var}Y + 2\operatorname{Cov}(X,Y)`$ |

### Bayes' theorem: updating beliefs

```math
P(A\mid B) = \frac{P(B\mid A)\,P(A)}{P(B)}, \qquad P(B) = \sum_i P(B\mid A_i)\,P(A_i)
```

**The classic surprise:** a test that is 99% accurate for a disease affecting 1 in 1000 people. If you test positive, the chance you are actually sick is only about **9%**, because the many healthy people produce more false positives than the few sick people produce true positives.

### The distribution cheat sheet

| Distribution | $`P(X = k)`$ or $`f(x)`$ | Mean | Variance | Models |
|---|---|---|---|---|
| **Binomial** $`B(n,p)`$ | $`\binom{n}{k}p^k(1-p)^{n-k}`$ | $`np`$ | $`np(1-p)`$ | successes in $`n`$ independent trials |
| **Poisson** $`(\mu)`$ | $`\frac{\mu^k e^{-\mu}}{k!}`$ | $`\mu`$ | $`\mu`$ | rare events per interval (arrivals, defects) |
| **Hypergeometric** | $`\frac{\binom{M}{k}\binom{N-M}{n-k}}{\binom{N}{n}}`$ | $`n\frac{M}{N}`$ | $`n\frac{M}{N}\left(1-\frac{M}{N}\right)\frac{N-n}{N-1}`$ | sampling **without** replacement |
| **Uniform** $`[a,b]`$ | $`\frac{1}{b-a}`$ | $`\frac{a+b}{2}`$ | $`\frac{(b-a)^2}{12}`$ | rounding error, random init |
| **Normal** $`N(\mu,\sigma^2)`$ | $`\frac{1}{\sigma\sqrt{2\pi}}e^{-(x-\mu)^2/2\sigma^2}`$ | $`\mu`$ | $`\sigma^2`$ | sums of many small effects |
| **Exponential** $`(\lambda)`$ | $`\lambda e^{-\lambda x}`$ | $`1/\lambda`$ | $`1/\lambda^2`$ | waiting times between Poisson events |

**Why the normal distribution is everywhere:** by the **Central Limit Theorem**, the sum of many independent small effects is approximately normal, whatever their individual distributions. The binomial and Poisson curves in the figure already look Gaussian.

## Worth stopping for

- **Weight initialisation is §24.9.** A neuron computes $`\sum_{i=1}^{n} w_i x_i`$. With independent, zero-mean terms, $`\operatorname{Var} = n\operatorname{Var}(w)\operatorname{Var}(x)`$. To keep signals from exploding or vanishing through depth, choose $`\operatorname{Var}(w) = 1/n`$ (Xavier/LeCun) or $`2/n`$ for ReLU (He initialisation).
- **An LLM samples a categorical distribution.** Every generated token is a draw from $`\text{softmax}(\text{logits}/T)`$ ([Ch. 31](../part-h-math-for-ai/31-neural-networks-transformers.md)).
- **Serving capacity uses Poisson arrivals.** Request arrivals at an inference endpoint are often modelled as a Poisson process, with exponential gaps between requests. Queueing theory built on that model sizes GPU fleets.
- **The birthday paradox:** with only 23 people, the chance that two share a birthday exceeds 50%. The same arithmetic governs hash collisions and near-duplicate detection in training data.

## Where you meet it

| Engineering | AI / computing |
|---|---|
| Reliability (failure probabilities), quality defects (Poisson) | Weight initialisation, dropout (Bernoulli masks) |
| Signal noise modelling (Gaussian) | Token sampling, Bayesian updating ([Ch. 29](../part-h-math-for-ai/29-bayesian-inference-sampling.md)) |
| Traffic and queueing (Poisson arrivals) | Load modelling for inference serving, A/B test design |

## Where people slip

- $`P(A\mid B) \ne P(B\mid A)`$. Confusing the two is the *prosecutor's fallacy*.
- Independence is **not** the same as being mutually exclusive. Exclusive events with positive probability are always dependent.
- Zero correlation does not imply independence. $`X`$ and $`X^2`$ for symmetric $`X`$ have zero correlation but are clearly dependent.

## Run it

```python
p_d, sens, spec = 0.001, 0.99, 0.99
p_pos = sens*p_d + (1-spec)*(1-p_d)
print(f"P(sick | positive) = {sens*p_d/p_pos:.1%}")      # ≈ 9.0%
```

```text
P(sick | positive) = 9.0%
```

## In the book

- 24.1 Data Representation. Average. Spread
- 24.2 Experiments, Outcomes, Events
- 24.3 Probability
- 24.4 Permutations and Combinations
- 24.5 Random Variables. Probability Distributions
- 24.6 Mean and Variance of a Distribution
- 24.7 Binomial, Poisson, and Hypergeometric Distributions
- 24.8 Normal Distribution
- 24.9 Distributions of Several Random Variables
