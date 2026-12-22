# How We Keep Your Money Safe

This page explains where partner money is held, how we protect it, and what isn't protected. It describes live accounts. The sandbox uses simulated money only.

## The short version

- Artery is not a bank, and your balance is **not a bank deposit**.
- No deposit insurance or compensation scheme covers your balance.
- Your balance is owed to you in USDT, and you can withdraw what is available to wallets we have approved.
- If Artery became insolvent, you would have an **unsecured claim against Artery** for your balance.
- We protect it with custody at a licensed provider, strict withdrawal controls and regular reconciliation.

## Where your money is

**When your customer pays.** Your customer pays in rand, in cash or by card at a till, or through a banking app. The payment network collects the rand and pays it to Artery's bank account.

**When the payment is confirmed.** The value is converted at the rate locked for that payment. After fees, it appears in your Pending balance in US dollars.

**When it settles.** On its settlement date, the amount moves to your Available balance. You can withdraw it in USDT.

**When you add funds.** You can also add USDT yourself, by sending it to your own funding address. Your address identifies the deposit as yours. Our custody provider then holds it together with other partners' USDT.

## How USDT is held

**Artery doesn't hold USDT itself.** It is held by a specialist custody provider that the Financial Sector Conduct Authority (FSCA) has licensed as a crypto asset service provider. The provider holds the private keys and signs each transfer.

The custody accounts are **in Artery's name, and they are pooled**. You don't have an account in your own name with the provider. Artery's ledger records how much we owe each partner.

## How we protect your balance

### Only approved wallets can receive money

- Only your account's Owner can propose a withdrawal wallet, and only in the dashboard. An API key can't add one.
- We confirm each request with you through a second channel before we approve the wallet.
- A newly approved wallet waits 24 hours before its first withdrawal.
- You can remove a wallet at any time, with immediate effect.

### Withdrawals need strong proof

- A withdrawal from the dashboard needs the Owner's sign-in and a fresh code from a second factor.
- A withdrawal through the API needs a key with a special permission, and the key only works from IP addresses you have listed.
- Every withdrawal has to fit within your limits, for each withdrawal and for each 24 hours.

### We check the books

- We compare our ledger with the records of the payment network, our bank and our custody provider.
- Before a settlement batch runs, we check that the USDT held by our custody provider covers what partners can withdraw.
- You receive a statement every day, so you can check our figures against yours.

## What isn't protected

We'd like you to know the limits before you use Artery.

**No deposit insurance.** South Africa's Corporation for Deposit Insurance (CODI) covers qualifying deposits at member banks, up to R100,000 for each depositor at each bank. Artery is not a bank, so your Artery balance isn't covered.

**USDT can lose value.** USDT is designed to be worth one US dollar, but a third party issues it and nobody guarantees that value. If it falls, you carry the loss. We may pause all withdrawals if USDT falls below $0.90, or if its issuer freezes it or fails.

**Mistaken transfers can be permanent.** If you send the wrong token, use the wrong network or enter the wrong address, we may not be able to credit or recover it. Read the [funding rules](https://docs.artery.money/knowledge-base/funding-with-stablecoin) first, and test each new wallet with a small amount.

**Artery or a provider could fail.** Your balance depends on Artery, our bank and our custody provider. Your claim is against Artery, and it is **unsecured**. You don't have a claim to specific USDT in the custody accounts. If Artery became insolvent, you would rank with its other unsecured creditors, after any secured and preferred creditors. You might be paid late, and you might not get your full balance back.

## When we may hold money

We may hold a payment, or pause withdrawals, when:

- a payment is reported as fraudulent or disputed
- a transaction looks suspicious
- our records and a provider's records don't match
- a bank, a regulator, a court or the law requires it

We'll tell you about a hold that affects you as soon as we can, unless the law prevents it. Your partner agreement sets out the full rules.

## How you can help

- Keep your second factor and API keys safe.
- Give API keys only the permissions they need.
- Check your statement every day.
- Email fraud@artery.money as soon as something looks wrong.

**Artery will never ask you for a sign-in link, a code or an API key.**

## Questions

Email support@artery.money. Your partner agreement is the binding document for live services. If it says something different from this page, the agreement applies.
