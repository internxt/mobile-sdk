# Contributing

Contributions are always welcome, no matter how large or small!

We want this community to be friendly and respectful to each other. Please follow it in all your interactions with the project. Before contributing, please read the [code of conduct](./CODE_OF_CONDUCT.md).

## Development workflow

To get started with the project, create your `.npmrc` from the template, so `@internxt` packages are installed from npm. Then run `npm run bootstrap` in the root directory to install the dependencies of the library and the example app, and the iOS pods:

```sh
cp .npmrc.template .npmrc
npm run bootstrap
```

While developing, you can run the [example app](/example/) to test your changes. Any changes you make in your library's JavaScript code will be reflected in the example app without a rebuild. If you change any native code, then you'll need to rebuild the example app.

To start the packager:

```sh
npm run example start
```

To run the example app on Android:

```sh
npm run example android
```

To run the example app on iOS:

```sh
npm run example ios
```

Make sure your code passes TypeScript, ESLint and Prettier. Run the following to verify:

```sh
npm run typecheck
npm run lint
npm run format
```

To fix lint and formatting errors, run the following:

```sh
npm run lint:fix
npm run format:fix
```

Remember to add tests for your change if possible. Run the unit tests by:

```sh
npm test
```

To edit the Objective-C or Swift files, open `example/ios/MobileSdkExample.xcworkspace` in XCode and find the source files at `Pods > Development Pods > @internxt/mobile-sdk`.

To edit the Java or Kotlin files, open `example/android` in Android studio and find the source files at `internxt-mobile-sdk` under `Android`.

### Commit message convention

We follow the [conventional commits specification](https://www.conventionalcommits.org/en) for our commit messages:

- `fix`: bug fixes, e.g. fix crash due to deprecated method.
- `feat`: new features, e.g. add new method to the module.
- `refactor`: code refactor, e.g. migrate from class components to hooks.
- `docs`: changes into documentation, e.g. add usage example for the module..
- `test`: adding or updating tests, e.g. add integration tests using detox.
- `chore`: tooling changes, e.g. change CI config.

Our pre-commit hooks verify that your commit message matches this format when committing.

### Linting and tests

[ESLint](https://eslint.org/), [Prettier](https://prettier.io/), [TypeScript](https://www.typescriptlang.org/)

We use [TypeScript](https://www.typescriptlang.org/) for type checking, [ESLint](https://eslint.org/) with [Prettier](https://prettier.io/) for linting and formatting the code, and [Jest](https://jestjs.io/) for testing.

Our pre-commit hooks verify that the linter and tests pass when committing.

### Publishing to npm

New versions are published to npm by the publish workflow with [trusted publishing](https://docs.npmjs.com/trusted-publishers). To publish a new version:

1. Bump `version` in `package.json` and merge it into `main`.
2. Create a GitHub release from `main` with a tag like `v1.2.3`.

Creating the release runs the tests and publishes the package to npm.

### Scripts

The `package.json` file contains various scripts for common tasks:

- `npm run bootstrap`: setup project by installing all dependencies and pods.
- `npm run typecheck`: type-check files with TypeScript.
- `npm run lint`: lint files with ESLint.
- `npm run format`: check formatting with Prettier.
- `npm test`: run unit tests with Jest.
- `npm run example start`: start the Metro server for the example app.
- `npm run example android`: run the example app on Android.
- `npm run example ios`: run the example app on iOS.

### Sending a pull request

> **Working on your first pull request?** You can learn how from this _free_ series: [How to Contribute to an Open Source Project on GitHub](https://app.egghead.io/playlists/how-to-contribute-to-an-open-source-project-on-github).

When you're sending a pull request:

- Prefer small pull requests focused on one change.
- Verify that linters and tests are passing.
- Review the documentation to make sure it looks good.
- Follow the pull request template when opening a pull request.
- For pull requests that change the API or implementation, discuss with maintainers first by opening an issue.
