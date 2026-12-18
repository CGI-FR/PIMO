# Contributing to PIMO

:+1::tada: First off, thanks for taking the time to contribute! :tada::+1:

## How to submit a contribution

### Prerequisites

You need :

- Visual Studio Code ([download](https://code.visualstudio.com/)) with the [Remote - Containers extension](https://marketplace.visualstudio.com/items?itemName=ms-vscode-remote.remote-containers) installed.
- Docker Desktop (Windows, macOS) or Docker CE/EE (Linux)

Details are available on [the official Visual Studio documentation](https://code.visualstudio.com/docs/remote/containers#_getting-started).

#### PIMO Play frontend

The PIMO Play frontend in `web/play` uses Yarn Classic 1.22 and requires Node.js `^22.22.3 || ^24.15.0 || >=26.0.0`, as declared by `engines` in `web/play/package.json`. The devcontainer provides Node.js 24 from its Alpine packages, and the CI and release workflows build PIMO Play inside that container.

To run the development server, start `pimo play` on its default port 3010, then run `yarn install`, `yarn tailwind-elm` and `yarn start` in `web/play`. The development server forwards `/play` and `/flow` requests to `pimo play`.

### Steps to submit a contribution

1. Make sure the topic is not already discussed by an opened issue
2. Submit your idea in [an new issue](https://github.com/CGI-FR/PIMO/issues/new) to discuss about it with us
3. Then you can open and submit a Pull Request to the project

### Checklists for pull requests

- [ ] The code you added/modified **compile**
- [ ] The code you added/modified **is linted** (run the `neon lint` command)
- [ ] The code you added/modified **is covered by unit tests** and **all tests are passing** (run the `neon test` command)
- [ ] The features you added/modified or the bugs you fixed **are covered by integration tests** and **all integration tests are passing** (run the `neon test-int` command)
