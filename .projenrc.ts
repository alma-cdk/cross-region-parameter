import { AlmaCdkConstructLibrary } from "@alma-cdk/construct-library";
import { cdk } from "projen";

const MAJOR_VERSION = 2;

const project = new AlmaCdkConstructLibrary({
  name: "@alma-cdk/cross-region-parameter",
  author: "Alma Media",
  authorAddress: "opensource@almamedia.dev",
  description:
    "Store AWS SSM Parameter Store Parameters into another AWS Region with AWS CDK",
  keywords: [
    "cdk",
    "aws-cdk",
    "awscdk",
    "aws",
    "cross-region",
    "ssm",
    "parameter",
  ],
  repositoryUrl: "https://github.com/alma-cdk/cross-region-parameter.git",
  stability: cdk.Stability.EXPERIMENTAL,
  majorVersion: MAJOR_VERSION,
  releaseEnvironment: "production",
  devDeps: [
    "constructs",
    "aws-cdk-lib",
    "@alma-cdk/construct-library",
    "@types/prettier@2.6.0",
    "@types/change-case",
    // Types only: the SDK calls are executed by the AwsCustomResource runtime,
    // which ships its own SDK. Nothing is imported at runtime, so this must not
    // become a (bundled) dependency.
    "@aws-sdk/client-ssm",
  ],
  bundledDeps: ["change-case"],
  pnpmSettings: {
    overrides: {
      // js-yaml 3.x reaches the tree only through @istanbuljs/load-nyc-config,
      // which declares ^3.13.1 but which `pnpm update` will not lift off a
      // vulnerable 3.x release on its own. Fixes GHSA-52cp-r559-cp3m,
      // GHSA-5p4m-2wfm-xmqj, GHSA-h67p-54hq-rp68 and GHSA-2883-xcg3-v3hh.
      // Scoped to 3 so that eslint's js-yaml 4.x is left on its own major.
      "js-yaml@3": "^3.15.2",
      // glob 7 has no fix for GHSA-c6wh-w8c3-cv3g, and its two users cannot
      // simply be moved to glob 14. test-exclude 6 calls
      // `promisify(require("glob"))`, which fails on glob 14, so it moves to
      // test-exclude 7 instead. babel-plugin-istanbul only uses its constructor
      // and shouldInstrument(), which 7.x keeps, and the existing glob override
      // lifts its glob 10 to 14. eslint-import-resolver-typescript 2.x imports
      // only `sync`, which glob 14 still exports.
      "test-exclude@6": "^7.0.1",
      "eslint-import-resolver-typescript@2>glob": "^14.0.6",
    },
  },
});

project.synth();
