# Working on the Karevo website

## Branches

| Branch | What it is | Deploys to |
| --- | --- | --- |
| `main` | What customers use | https://www.karevo.id |
| `staging` | Where work comes together and gets tried first | https://staging.karevo.id |

1. **Start from staging**, never from main:

   ```
   git checkout staging
   git pull
   git checkout -b feat/short-description
   ```

2. **Open your pull request into staging.** It's the default branch, so GitHub picks it for you. The **Checks** job has to pass before it can merge.
3. **Try it on staging** (https://staging.karevo.id) once it's merged. Staging has its own data, so test freely.
4. **Releasing** is for the CTO or a senior engineer: they open a pull request from **staging** into **main** and merge it with **Create a merge commit** (not squash or rebase, which would make staging and main drift apart). Only they can merge into main. A pull request into main from any other branch fails the **Into main only from staging** check.

## Before you push

Run what CI runs (`.github/workflows/ci.yml`):

```
cd frontend
npm run lint
npm run build
```

## Commit messages

`feat:`, `fix:` or `chore:`, then a short plain-English subject. Add a body saying what changed and why.
