<p align="center">
  <a href="https://stalliontech.io/">
    <img src="https://stalliontech.io/logo-purple.png" alt="Stallion Logo" width="180"/>
  </a>
</p>

#### [Sign up With Stallion](https://console.stalliontech.io/) to start using

# Stallion Command Line Interface (CLI)

[![npm Version](https://img.shields.io/npm/v/stallion-cli.svg)](https://www.npmjs.com/package/stallion-cli) [![License](https://img.shields.io/npm/l/stallion-cli)](https://www.npmjs.com/package/stallion-cli)

Stallion CLI is a unified tool for deploying react-native bundles to stallion servers.

## Prerequisites

The required Node.js version is 14 or higher.
Node.js version 16 is recommended

## Installation

### npm

```
npm install -g stallion-cli
```

### yarn

```
yarn global add stallion-cli
```

## Shell completion

Stallion supports TAB completion of commands, flags, and `--platform` values in zsh and bash.

To set it up automatically, run:

```
stallion completion install
```

The command adds the setup line to your shell's rc file. Restart the shell or source the rc file it names to enable completion.

To set it up manually:

- zsh: add `if command -v stallion >/dev/null; then eval "$(stallion completion zsh)"; fi` to `~/.zshrc`.
- bash: add `if command -v stallion >/dev/null; then eval "$(stallion completion bash)"; fi` to `~/.bashrc`, or to `~/.bash_profile` on macOS.

Example:

```
$ stallion l<TAB>
list-buckets  list-bundles  list-patches  list-projects  list-releases  login  logout
$ stallion list-bundles --platform <TAB>
android  ios
```

## Documentation

Document contains installation steps and usage

https://learn.stalliontech.io/docs/cli/installation

## Contributing

Please see the [contributing](./CONTRIBUTING.md) file
for an introduction to the codebase and what the various moving parts are.

## Open issues

Check out [open issues](https://github.com/stallion-tech/stallion-cli/issues) for a list of known issues, and discussions.

## Code of Conduct

You can find the code of conduct [here](./CODE_OF_CONDUCT.md)
