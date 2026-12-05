# Working on the website

## Local preview

From the `Personal Website` folder, run `./deploy_local.sh` and open [the local preview](http://127.0.0.1:8080/). The script starts Docker Desktop on macOS if needed and runs Jekyll with live reload.

## Deployment

GitHub Actions builds and publishes the site after a push to `main` or `master`. Keep `Gemfile.lock` in version control. It pins the dependencies for the Linux deployment runner and the local Docker preview.

The site is based on [al-folio](https://github.com/alshedivat/al-folio). The upstream setup and customization guides in this repository describe the full template.
