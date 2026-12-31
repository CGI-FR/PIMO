window.BENCHMARK_DATA = {
  "lastUpdate": 1798717557705,
  "repoUrl": "https://github.com/CGI-FR/PIMO",
  "entries": {
    "Benchmark": [
      {
        "commit": {
          "author": {
            "name": "CGI-FR",
            "username": "CGI-FR"
          },
          "committer": {
            "name": "CGI-FR",
            "username": "CGI-FR"
          },
          "id": "2542f9aeab44b1a3599aeaf073b254b6fcd8a4e5",
          "message": "chore(perf): add bench tests",
          "timestamp": "2022-02-07T17:15:00Z",
          "url": "https://github.com/CGI-FR/PIMO/pull/101/commits/2542f9aeab44b1a3599aeaf073b254b6fcd8a4e5"
        },
        "date": 1647383657178,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkPimoRun",
            "value": 204609,
            "unit": "ns/op\t   16382 B/op\t     329 allocs/op",
            "extra": "55201 times\n2 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "youen.peron@cgi.com",
            "name": "Youen Péron",
            "username": "youen"
          },
          "committer": {
            "email": "youen.peron@cgi.com",
            "name": "Youen Péron",
            "username": "youen"
          },
          "distinct": true,
          "id": "189063e904eb2fe9b60678e446bd6c63a0c4db45",
          "message": "chore(bench): fix push on main",
          "timestamp": "2022-03-16T20:39:27Z",
          "tree_id": "fe14f13b1b4f9b3e3dafb7cd2f66ac8da4c8c6c4",
          "url": "https://github.com/CGI-FR/PIMO/commit/189063e904eb2fe9b60678e446bd6c63a0c4db45"
        },
        "date": 1647463331233,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkPimoRun",
            "value": 203084,
            "unit": "ns/op\t   16491 B/op\t     343 allocs/op",
            "extra": "54726 times\n2 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "youen.peron@cgi.com",
            "name": "Youen Péron",
            "username": "youen"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "6b19a21674026c71e56306cf212872786f7fcbf7",
          "message": "perf(pipe): remove useless dict copy (#104)",
          "timestamp": "2022-03-16T22:42:56+01:00",
          "tree_id": "6205484a3d55ce250e797b0faa3e1152b28414c8",
          "url": "https://github.com/CGI-FR/PIMO/commit/6b19a21674026c71e56306cf212872786f7fcbf7"
        },
        "date": 1647467129749,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkPimoRun",
            "value": 199277,
            "unit": "ns/op\t    4050 B/op\t     120 allocs/op",
            "extra": "60043 times\n2 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "37d680306785aa316089ff5b9c5c99bd8a4f7412",
          "message": "chore(deps): bump github.com/labstack/echo/v4 from 4.7.1 to 4.7.2 (#106)\n\nBumps [github.com/labstack/echo/v4](https://github.com/labstack/echo) from 4.7.1 to 4.7.2.\r\n- [Release notes](https://github.com/labstack/echo/releases)\r\n- [Changelog](https://github.com/labstack/echo/blob/master/CHANGELOG.md)\r\n- [Commits](https://github.com/labstack/echo/compare/v4.7.1...v4.7.2)\r\n\r\n---\r\nupdated-dependencies:\r\n- dependency-name: github.com/labstack/echo/v4\r\n  dependency-type: direct:production\r\n  update-type: version-update:semver-patch\r\n...\r\n\r\nSigned-off-by: dependabot[bot] <support@github.com>\r\n\r\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2022-03-17T07:42:40+01:00",
          "tree_id": "4f7ba023675b5e158904697b631203b41dabee62",
          "url": "https://github.com/CGI-FR/PIMO/commit/37d680306785aa316089ff5b9c5c99bd8a4f7412"
        },
        "date": 1647499524173,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkPimoRun",
            "value": 213660,
            "unit": "ns/op\t    4013 B/op\t     106 allocs/op",
            "extra": "53143 times\n2 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "89643755+giraud10@users.noreply.github.com",
            "name": "giraud10",
            "username": "giraud10"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "76cca7006bfd5b631ac08fc98244d75db88e3b93",
          "message": "feat(dateParser): add unixEpoch format (#108)\n\n* feat(dateParser): add unixEpoch format\r\n\r\n* test: add dateParser test for unixEpoch format\r\n\r\nCo-authored-by: Youen Péron <youen.peron@cgi.com>",
          "timestamp": "2022-03-18T10:34:40+01:00",
          "tree_id": "14de4783d5e5c8ced2ea053225736e3cc7dc3850",
          "url": "https://github.com/CGI-FR/PIMO/commit/76cca7006bfd5b631ac08fc98244d75db88e3b93"
        },
        "date": 1647596236004,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkPimoRun",
            "value": 182353,
            "unit": "ns/op\t    3988 B/op\t     106 allocs/op",
            "extra": "69640 times\n2 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "youen.peron@cgi.com",
            "name": "Youen Péron",
            "username": "youen"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "6c5569849771d0985739f3f2b9a6acb454232cb4",
          "message": "fix: use fromcache after a mask which causes a change in the type of the value (#110)\n\n* test: add bug in venom test\r\n\r\n* fix(fromCache): bad number type in cache\r\n\r\n* fix: regression on dataParser mask\r\n\r\n* test: fix test clean type\r\n\r\n* test: fix template notation\r\n\r\n* test: fix venom test\r\n\r\n* docs: update changelog\r\n\r\nCo-authored-by: Marie Giraud <marie.giraud@cgi.com>\r\nCo-authored-by: adrienaury <adrien.aury@cgi.com>",
          "timestamp": "2022-03-30T11:59:24+02:00",
          "tree_id": "f15141e45c5074e407babc35456f92c731223fa3",
          "url": "https://github.com/CGI-FR/PIMO/commit/6c5569849771d0985739f3f2b9a6acb454232cb4"
        },
        "date": 1648634528754,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkPimoRun",
            "value": 185464,
            "unit": "ns/op\t    4044 B/op\t     106 allocs/op",
            "extra": "63253 times\n2 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "44274230+adrienaury@users.noreply.github.com",
            "name": "Adrien Aury",
            "username": "adrienaury"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "9d09335d62c1faad21c9e67b5b59e551db388b02",
          "message": "test: bench with large data test (#112)\n\n* test: wip bench large\r\n\r\n* test: bench large",
          "timestamp": "2022-04-01T14:47:35+02:00",
          "tree_id": "4f7aaf11f9a090eb2e55fd9e1cd4c34d62c443b9",
          "url": "https://github.com/CGI-FR/PIMO/commit/9d09335d62c1faad21c9e67b5b59e551db388b02"
        },
        "date": 1648817448616,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkPimoRun",
            "value": 217542,
            "unit": "ns/op\t    4126 B/op\t     120 allocs/op",
            "extra": "52362 times\n2 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge",
            "value": 3798171,
            "unit": "ns/op\t  628178 B/op\t    5431 allocs/op",
            "extra": "2995 times\n2 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "ff0dfac8af91a29dafebc126a01ef3da07b7da26",
          "message": "chore(deps): bump github.com/Trendyol/overlog from 0.1.0 to 0.1.1 (#113)\n\nBumps [github.com/Trendyol/overlog](https://github.com/Trendyol/overlog) from 0.1.0 to 0.1.1.\r\n- [Release notes](https://github.com/Trendyol/overlog/releases)\r\n- [Commits](https://github.com/Trendyol/overlog/compare/v0.1.0...v0.1.1)\r\n\r\n---\r\nupdated-dependencies:\r\n- dependency-name: github.com/Trendyol/overlog\r\n  dependency-type: direct:production\r\n  update-type: version-update:semver-patch\r\n...\r\n\r\nSigned-off-by: dependabot[bot] <support@github.com>\r\n\r\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2022-04-14T11:29:06+02:00",
          "tree_id": "063f2f6c5d2083b589ae1fdee34d3731fb424baf",
          "url": "https://github.com/CGI-FR/PIMO/commit/ff0dfac8af91a29dafebc126a01ef3da07b7da26"
        },
        "date": 1649928715573,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkPimoRun",
            "value": 182511,
            "unit": "ns/op\t    4149 B/op\t     120 allocs/op",
            "extra": "63230 times\n2 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge",
            "value": 3168194,
            "unit": "ns/op\t  628550 B/op\t    5489 allocs/op",
            "extra": "3843 times\n2 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "57703518+Baguettte@users.noreply.github.com",
            "name": "P0la__brD",
            "username": "Baguettte"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "b1b3dc3bf70c47a7b753f882b9a5bdcbd7b1ff6e",
          "message": "feat(customseed): add custom seed forcing in config (#92)\n\n* feat(randomInt): add custom seed forcing in config\r\n\r\n* refactor(randomInt): custom seeding\r\n\r\n* chore(customSeed): add NewSeeder in model\r\n\r\n* feat(customseed): add venom test\r\n\r\n* feat(customseed): add doc\r\n\r\n* feat(customseed): impact all masks\r\n\r\n* docs(customseed): update changelog\r\n\r\n* feat(customseed): implement regex seed\r\n\r\n* feat(customseed): implement regex seed\r\n\r\n* fix(customseed): regex seed\r\n\r\n* chore(customseed): revert mistake\r\n\r\n* test(customseed): add venom test for each mask\r\n\r\n* test(customseed): add venom test for each mask\r\n\r\nCo-authored-by: adrienaury <adrien.aury@cgi.com>\r\nCo-authored-by: Adrien Aury <44274230+adrienaury@users.noreply.github.com>",
          "timestamp": "2022-04-29T17:29:05+02:00",
          "tree_id": "8c24479349756d5fc3f732663d15e63e8f8a2fe3",
          "url": "https://github.com/CGI-FR/PIMO/commit/b1b3dc3bf70c47a7b753f882b9a5bdcbd7b1ff6e"
        },
        "date": 1651246322163,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkPimoRun",
            "value": 184757,
            "unit": "ns/op\t    4146 B/op\t     120 allocs/op",
            "extra": "63484 times\n2 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge",
            "value": 3079898,
            "unit": "ns/op\t  628526 B/op\t    5489 allocs/op",
            "extra": "3852 times\n2 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "57703518+Baguettte@users.noreply.github.com",
            "name": "P0la__brD",
            "username": "Baguettte"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "fc4f9e47874892abf42ba551eb3e4c8b234a6711",
          "message": "feat(transcode): add transcode mask (#93)\n\n* feat(transcode): add mask transcode\r\n\r\n* feat(transcode): add classes field\r\n\r\n* feat(transcode): add default classes\r\n\r\n* feat(transcode): activate mask\r\n\r\n* feat(transcode): add venom test case\r\n\r\n* feat(transcode): add venom test case\r\n\r\n* feat(transcode): add seeder + venom test case\r\n\r\n* feat(transcode): changelog\r\n\r\n* feat(transcode): readme\r\n\r\nCo-authored-by: Adrien Aury <44274230+adrienaury@users.noreply.github.com>\r\nCo-authored-by: Adrien Aury <adrien.aury@cgi.com>",
          "timestamp": "2022-05-11T16:12:08+02:00",
          "tree_id": "8c7cbdbe966724d857fc706a11a4ac12521f0dc5",
          "url": "https://github.com/CGI-FR/PIMO/commit/fc4f9e47874892abf42ba551eb3e4c8b234a6711"
        },
        "date": 1652278495481,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkPimoRun",
            "value": 182241,
            "unit": "ns/op\t    4149 B/op\t     120 allocs/op",
            "extra": "63205 times\n2 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge",
            "value": 3209278,
            "unit": "ns/op\t  628735 B/op\t    5489 allocs/op",
            "extra": "3562 times\n2 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "89643755+giraud10@users.noreply.github.com",
            "name": "giraud10",
            "username": "giraud10"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "072b69d95cc10d4eea76d9568df6108255cc4619",
          "message": "docs: fromjson mask (#115)\n\n* docs: update README with fromjson mask\r\n\r\n* docs: update README with fromjson mask\r\n\r\n* docs(fromjson): update README",
          "timestamp": "2022-05-14T10:11:34+02:00",
          "tree_id": "4a2f712411c5dc7d8ad742c96256ae898afe6b2b",
          "url": "https://github.com/CGI-FR/PIMO/commit/072b69d95cc10d4eea76d9568df6108255cc4619"
        },
        "date": 1652516055417,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkPimoRun",
            "value": 181998,
            "unit": "ns/op\t    4140 B/op\t     120 allocs/op",
            "extra": "64113 times\n2 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge",
            "value": 3145871,
            "unit": "ns/op\t  628521 B/op\t    5489 allocs/op",
            "extra": "3936 times\n2 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "44274230+adrienaury@users.noreply.github.com",
            "name": "Adrien Aury",
            "username": "adrienaury"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "7d0373c77f210f908e96ae01626d84334dcd1df0",
          "message": "feat(play): client side (#116)\n\n* feat(play): basic client interface and data masking\r\n\r\n* feat(play): Several changes based on pull request comments\r\n\r\n* feat(play): lint validation changes\r\n\r\n* feat(play): fixed go.mod suppression issue\r\n\r\n* feat(play): fixed go.mod suppression issue V2\r\n\r\nCo-authored-by: Tibo Pfeifer <tibo.pfeifer@cgi.com>",
          "timestamp": "2022-05-31T16:56:09+02:00",
          "tree_id": "401779826822f43cbae144c133d6a0317fa8807b",
          "url": "https://github.com/CGI-FR/PIMO/commit/7d0373c77f210f908e96ae01626d84334dcd1df0"
        },
        "date": 1654009140772,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkPimoRun",
            "value": 186182,
            "unit": "ns/op\t    4149 B/op\t     120 allocs/op",
            "extra": "63202 times\n2 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge",
            "value": 3030251,
            "unit": "ns/op\t  628585 B/op\t    5488 allocs/op",
            "extra": "3752 times\n2 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "44274230+adrienaury@users.noreply.github.com",
            "name": "Adrien Aury",
            "username": "adrienaury"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "0c51730d048c3215e46ecd0d7f5c9708f5aa59ce",
          "message": "docs: update changelog",
          "timestamp": "2022-05-31T16:57:08+02:00",
          "tree_id": "369fab73e962feb61d31c3680fcff1de33ada1a2",
          "url": "https://github.com/CGI-FR/PIMO/commit/0c51730d048c3215e46ecd0d7f5c9708f5aa59ce"
        },
        "date": 1654009208963,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkPimoRun",
            "value": 198553,
            "unit": "ns/op\t    3946 B/op\t     106 allocs/op",
            "extra": "60052 times\n2 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge",
            "value": 3564138,
            "unit": "ns/op\t  628782 B/op\t    5488 allocs/op",
            "extra": "3415 times\n2 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "d17dfc2fb73f81e4e49678cfbc84567ceff1fe12",
          "message": "chore(deps): bump github.com/rs/zerolog from 1.26.1 to 1.27.0 (#119)\n\nBumps [github.com/rs/zerolog](https://github.com/rs/zerolog) from 1.26.1 to 1.27.0.\r\n- [Release notes](https://github.com/rs/zerolog/releases)\r\n- [Commits](https://github.com/rs/zerolog/compare/v1.26.1...v1.27.0)\r\n\r\n---\r\nupdated-dependencies:\r\n- dependency-name: github.com/rs/zerolog\r\n  dependency-type: direct:production\r\n  update-type: version-update:semver-minor\r\n...\r\n\r\nSigned-off-by: dependabot[bot] <support@github.com>\r\n\r\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2022-06-10T09:01:23+02:00",
          "tree_id": "3c1fcce08cc0fbe1111ff583a954d8a91f96c13f",
          "url": "https://github.com/CGI-FR/PIMO/commit/d17dfc2fb73f81e4e49678cfbc84567ceff1fe12"
        },
        "date": 1654844645324,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkPimoRun",
            "value": 182812,
            "unit": "ns/op\t    4146 B/op\t     120 allocs/op",
            "extra": "63510 times\n2 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge",
            "value": 3195944,
            "unit": "ns/op\t  628627 B/op\t    5489 allocs/op",
            "extra": "3685 times\n2 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "e41228b5b933615ce0f097b29809771f4b564948",
          "message": "chore(deps): bump github.com/stretchr/testify from 1.7.1 to 1.7.2 (#118)\n\nBumps [github.com/stretchr/testify](https://github.com/stretchr/testify) from 1.7.1 to 1.7.2.\r\n- [Release notes](https://github.com/stretchr/testify/releases)\r\n- [Commits](https://github.com/stretchr/testify/compare/v1.7.1...v1.7.2)\r\n\r\n---\r\nupdated-dependencies:\r\n- dependency-name: github.com/stretchr/testify\r\n  dependency-type: direct:production\r\n  update-type: version-update:semver-patch\r\n...\r\n\r\nSigned-off-by: dependabot[bot] <support@github.com>\r\n\r\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2022-06-10T09:14:09+02:00",
          "tree_id": "c771577ef688fae3a49939ff3fa6726e30b11c13",
          "url": "https://github.com/CGI-FR/PIMO/commit/e41228b5b933615ce0f097b29809771f4b564948"
        },
        "date": 1654845431654,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkPimoRun",
            "value": 227910,
            "unit": "ns/op\t    4036 B/op\t     106 allocs/op",
            "extra": "51156 times\n2 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge",
            "value": 3901132,
            "unit": "ns/op\t  628519 B/op\t    5488 allocs/op",
            "extra": "3051 times\n2 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "f1833e2568bd6fd533cd0c355ffeb6adcebc51a5",
          "message": "chore(deps): bump github.com/spf13/cast from 1.4.1 to 1.5.0 (#117)\n\n* chore(deps): bump github.com/spf13/cast from 1.4.1 to 1.5.0\r\n\r\nBumps [github.com/spf13/cast](https://github.com/spf13/cast) from 1.4.1 to 1.5.0.\r\n- [Release notes](https://github.com/spf13/cast/releases)\r\n- [Commits](https://github.com/spf13/cast/compare/v1.4.1...v1.5.0)\r\n\r\n---\r\nupdated-dependencies:\r\n- dependency-name: github.com/spf13/cast\r\n  dependency-type: direct:production\r\n  update-type: version-update:semver-minor\r\n...\r\n\r\nSigned-off-by: dependabot[bot] <support@github.com>\r\n\r\n* chore(deps): bump github.com/spf13/cast from 1.4.1 to 1.5.0\r\n\r\nBumps [github.com/spf13/cast](https://github.com/spf13/cast) from 1.4.1 to 1.5.0.\r\n- [Release notes](https://github.com/spf13/cast/releases)\r\n- [Commits](https://github.com/spf13/cast/compare/v1.4.1...v1.5.0)\r\n\r\n---\r\nupdated-dependencies:\r\n- dependency-name: github.com/spf13/cast\r\n  dependency-type: direct:production\r\n  update-type: version-update:semver-minor\r\n...\r\n\r\nSigned-off-by: dependabot[bot] <support@github.com>\r\n\r\n* chore: go mod tidy -go=1.16 && -go=1.17\r\n\r\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>\r\nCo-authored-by: Adrien Aury <adrien.aury@cgi.com>",
          "timestamp": "2022-06-10T18:13:30+02:00",
          "tree_id": "d2d5351757c88336edd465e1e31a6e9d2d569537",
          "url": "https://github.com/CGI-FR/PIMO/commit/f1833e2568bd6fd533cd0c355ffeb6adcebc51a5"
        },
        "date": 1654877771616,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkPimoRun",
            "value": 177618,
            "unit": "ns/op\t    4120 B/op\t     120 allocs/op",
            "extra": "66322 times\n2 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge",
            "value": 3084972,
            "unit": "ns/op\t  628459 B/op\t    5489 allocs/op",
            "extra": "4015 times\n2 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "44274230+adrienaury@users.noreply.github.com",
            "name": "Adrien Aury",
            "username": "adrienaury"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "083604b8f48e22a1ffc6ceacd79f0bfc6fd7df36",
          "message": "Feat: pimo play monaco (#120)\n\n* feat(play): mocaco editor\r\n\r\n* fix(play): module name",
          "timestamp": "2022-06-16T23:01:22+02:00",
          "tree_id": "199bdd663e3a275b065f1984c5323076498a1581",
          "url": "https://github.com/CGI-FR/PIMO/commit/083604b8f48e22a1ffc6ceacd79f0bfc6fd7df36"
        },
        "date": 1655413456713,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkPimoRun",
            "value": 181902,
            "unit": "ns/op\t    4134 B/op\t     120 allocs/op",
            "extra": "64732 times\n2 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge",
            "value": 3195007,
            "unit": "ns/op\t  628693 B/op\t    5489 allocs/op",
            "extra": "3600 times\n2 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "44274230+adrienaury@users.noreply.github.com",
            "name": "Adrien Aury",
            "username": "adrienaury"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "f7c66349dc0e50d12f5601847089fd8a8f945fa6",
          "message": "fix(play): do not commit generated site (#121)\n\n* fix(play): do not commit generated website\r\n\r\n* fix(play): do not commit generated website\r\n\r\n* fix(play): do not commit generated website\r\n\r\n* fix(play): reset index.html after compile\r\n\r\n* fix(play): reset index.html after compile\r\n\r\n* fix(play): fix client .gitignore file\r\n\r\n* chore(play): do not precommit index.html\r\n\r\n* chore(play): always yarn install\r\n\r\n* chore(play): fix node_modules go.mod refresh\r\n\r\n* chore(play): remove readme.html\r\n\r\n* chore(play): leave README in the pimo play site\r\n\r\n* chore(play): hide README in final website\r\n\r\n* chore(play): put back readme.html",
          "timestamp": "2022-06-17T18:08:12+02:00",
          "tree_id": "4225225611f75b2abf805d32188fd2f82f31cbf0",
          "url": "https://github.com/CGI-FR/PIMO/commit/f7c66349dc0e50d12f5601847089fd8a8f945fa6"
        },
        "date": 1655482351979,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkPimoRun",
            "value": 205541,
            "unit": "ns/op\t    4082 B/op\t     120 allocs/op",
            "extra": "56558 times\n2 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge",
            "value": 3599809,
            "unit": "ns/op\t  628319 B/op\t    5488 allocs/op",
            "extra": "3243 times\n2 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "44274230+adrienaury@users.noreply.github.com",
            "name": "Adrien Aury",
            "username": "adrienaury"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "eb767b33678b6002609787821de05b43c545890f",
          "message": "feat(play): debounce refresh output (#122)\n\n* feat(play): debounce refresh output\r\n\r\n* chore(ci): fix when branch name has parenthesis\r\n\r\n* chore(neon): fix when branch name has parenthesis\r\n\r\n* feat(play): visual indicator of refresh + better events\r\n\r\n* feat(play): add basic error message\r\n\r\n* feat(play): better error message",
          "timestamp": "2022-06-19T11:16:53+02:00",
          "tree_id": "5168dd1d4fb7e940f8d4eb7edd18faf6a5f87750",
          "url": "https://github.com/CGI-FR/PIMO/commit/eb767b33678b6002609787821de05b43c545890f"
        },
        "date": 1655630490400,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkPimoRun",
            "value": 199395,
            "unit": "ns/op\t    4116 B/op\t     120 allocs/op",
            "extra": "53296 times\n2 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge",
            "value": 3906616,
            "unit": "ns/op\t  628298 B/op\t    5489 allocs/op",
            "extra": "3364 times\n2 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "44274230+adrienaury@users.noreply.github.com",
            "name": "Adrien Aury",
            "username": "adrienaury"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "91f1ce9f6dc01a7a96257a099705746a1b346900",
          "message": "feat(play): add flag to change play port number (#123)",
          "timestamp": "2022-06-19T11:58:42+02:00",
          "tree_id": "f16af2d202796c20cdd4013d7e18281311cf99c5",
          "url": "https://github.com/CGI-FR/PIMO/commit/91f1ce9f6dc01a7a96257a099705746a1b346900"
        },
        "date": 1655632991597,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkPimoRun",
            "value": 218731,
            "unit": "ns/op\t    4021 B/op\t     106 allocs/op",
            "extra": "52502 times\n2 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge",
            "value": 3919449,
            "unit": "ns/op\t  628530 B/op\t    5489 allocs/op",
            "extra": "3048 times\n2 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "44274230+adrienaury@users.noreply.github.com",
            "name": "Adrien Aury",
            "username": "adrienaury"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "f866ad15d916142afbfab9c1f3cdb23c58cc4b22",
          "message": "feat(play): responsive design (#124)\n\n* fix(play): npm, yarn and webpack config\r\n\r\n* chore(play): enable tailwind\r\n\r\n* chore(play): enable tailwind with webpack\r\n\r\n* feat(play): responsive website support\r\n\r\n* feat(play): pretty print JSON input and output\r\n\r\n* fix(play): revert background color to white",
          "timestamp": "2022-06-20T05:57:13+02:00",
          "tree_id": "cf65c59032d8de48ac4fe23e587c9d4da5699de8",
          "url": "https://github.com/CGI-FR/PIMO/commit/f866ad15d916142afbfab9c1f3cdb23c58cc4b22"
        },
        "date": 1655697730984,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkPimoRun",
            "value": 226443,
            "unit": "ns/op\t    4164 B/op\t     120 allocs/op",
            "extra": "49238 times\n2 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge",
            "value": 4097597,
            "unit": "ns/op\t  628540 B/op\t    5488 allocs/op",
            "extra": "2920 times\n2 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "44274230+adrienaury@users.noreply.github.com",
            "name": "Adrien Aury",
            "username": "adrienaury"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "90c6f9ec74163b656895e2ef74549ecc3554a044",
          "message": "feat(play): add banner (#125)\n\n* fix(play): add banner with pimo version\r\n\r\n* fix(play): link to github with target blank",
          "timestamp": "2022-06-20T07:10:36+02:00",
          "tree_id": "77ce560bed64400a9e402edaa021f4631342ef72",
          "url": "https://github.com/CGI-FR/PIMO/commit/90c6f9ec74163b656895e2ef74549ecc3554a044"
        },
        "date": 1655702094719,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkPimoRun",
            "value": 212967,
            "unit": "ns/op\t    3992 B/op\t     106 allocs/op",
            "extra": "55195 times\n2 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge",
            "value": 3702941,
            "unit": "ns/op\t  628399 B/op\t    5489 allocs/op",
            "extra": "3232 times\n2 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "44274230+adrienaury@users.noreply.github.com",
            "name": "Adrien Aury",
            "username": "adrienaury"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "beaeeb0931f0d4108a935dddff74c97af537e51c",
          "message": "fix(play): add security flag (#126)\n\n* fix(play): add security flag\r\n\r\n* fix(play): linting error",
          "timestamp": "2022-06-20T15:28:23+02:00",
          "tree_id": "d8333db38a9f7ff5fd298ab72ce135778a1f6f85",
          "url": "https://github.com/CGI-FR/PIMO/commit/beaeeb0931f0d4108a935dddff74c97af537e51c"
        },
        "date": 1655731942302,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkPimoRun",
            "value": 170297,
            "unit": "ns/op\t    4007 B/op\t     106 allocs/op",
            "extra": "67362 times\n2 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge",
            "value": 2999909,
            "unit": "ns/op\t  628662 B/op\t    5489 allocs/op",
            "extra": "3696 times\n2 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "44274230+adrienaury@users.noreply.github.com",
            "name": "Adrien Aury",
            "username": "adrienaury"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "b2cae222efd4a95965d11f62f7809431b243a38a",
          "message": "feat(play): improve masking schema (#127)\n\n* chore: upgrade schema library\r\n\r\n* feat: add inline documentation in json schema\r\n\r\n* feat(play): use tagged JSON schema\r\n\r\n* feat(play): use tagged JSON schema\r\n\r\n* fix(play): linting error\r\n\r\n* fix(play): update jsonschema",
          "timestamp": "2022-06-20T15:28:45+02:00",
          "tree_id": "dd2725006037e08fbdcd96d5b53731bce5b1c5d8",
          "url": "https://github.com/CGI-FR/PIMO/commit/b2cae222efd4a95965d11f62f7809431b243a38a"
        },
        "date": 1655732022305,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkPimoRun",
            "value": 228605,
            "unit": "ns/op\t    4146 B/op\t     120 allocs/op",
            "extra": "50684 times\n2 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge",
            "value": 3974730,
            "unit": "ns/op\t  628685 B/op\t    5488 allocs/op",
            "extra": "2834 times\n2 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Adrien Aury",
            "username": "adrienaury",
            "email": "44274230+adrienaury@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "ca50a35e9b115ec69fc3159dc92d2fd782ce5cdd",
          "message": "chore(build): fix when tag has slash",
          "timestamp": "2022-06-21T07:08:33Z",
          "url": "https://github.com/CGI-FR/PIMO/commit/ca50a35e9b115ec69fc3159dc92d2fd782ce5cdd"
        },
        "date": 1655796083570,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkPimoRun",
            "value": 181522,
            "unit": "ns/op\t    4036 B/op\t     106 allocs/op",
            "extra": "64113 times\n2 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge",
            "value": 3124822,
            "unit": "ns/op\t  628632 B/op\t    5489 allocs/op",
            "extra": "3718 times\n2 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "3119f073c05f341f7f9c102975978f177a3684fb",
          "message": "chore(deps): bump github.com/spf13/cobra from 1.4.0 to 1.5.0 (#129)\n\nBumps [github.com/spf13/cobra](https://github.com/spf13/cobra) from 1.4.0 to 1.5.0.\r\n- [Release notes](https://github.com/spf13/cobra/releases)\r\n- [Commits](https://github.com/spf13/cobra/compare/v1.4.0...v1.5.0)\r\n\r\n---\r\nupdated-dependencies:\r\n- dependency-name: github.com/spf13/cobra\r\n  dependency-type: direct:production\r\n  update-type: version-update:semver-minor\r\n...\r\n\r\nSigned-off-by: dependabot[bot] <support@github.com>\r\n\r\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2022-06-21T09:27:25+02:00",
          "tree_id": "f6685e5f1c1fc46dd321d411c34fc96b0a2375c3",
          "url": "https://github.com/CGI-FR/PIMO/commit/3119f073c05f341f7f9c102975978f177a3684fb"
        },
        "date": 1655796765371,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkPimoRun",
            "value": 257296,
            "unit": "ns/op\t    3966 B/op\t     106 allocs/op",
            "extra": "46138 times\n2 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge",
            "value": 4451413,
            "unit": "ns/op\t  628712 B/op\t    5488 allocs/op",
            "extra": "2770 times\n2 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "f257f1631e3ec5857b6e311c4dd1ddcfbad29518",
          "message": "chore(deps): bump github.com/stretchr/testify from 1.7.2 to 1.7.4 (#128)\n\nBumps [github.com/stretchr/testify](https://github.com/stretchr/testify) from 1.7.2 to 1.7.4.\r\n- [Release notes](https://github.com/stretchr/testify/releases)\r\n- [Commits](https://github.com/stretchr/testify/compare/v1.7.2...v1.7.4)\r\n\r\n---\r\nupdated-dependencies:\r\n- dependency-name: github.com/stretchr/testify\r\n  dependency-type: direct:production\r\n  update-type: version-update:semver-patch\r\n...\r\n\r\nSigned-off-by: dependabot[bot] <support@github.com>\r\n\r\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2022-06-21T09:33:34+02:00",
          "tree_id": "6d37e2de17e4694adc28cba0fc46f98c70420ce7",
          "url": "https://github.com/CGI-FR/PIMO/commit/f257f1631e3ec5857b6e311c4dd1ddcfbad29518"
        },
        "date": 1655797107222,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkPimoRun",
            "value": 229415,
            "unit": "ns/op\t    4144 B/op\t     120 allocs/op",
            "extra": "50816 times\n2 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge",
            "value": 4042825,
            "unit": "ns/op\t  628673 B/op\t    5489 allocs/op",
            "extra": "2872 times\n2 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "44274230+adrienaury@users.noreply.github.com",
            "name": "Adrien Aury",
            "username": "adrienaury"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "df01e31d17b0c8b5d7531040d77af10759150c41",
          "message": "feat(play): encode state in window URL (#130)",
          "timestamp": "2022-06-21T14:30:25+02:00",
          "tree_id": "9ab01b7371397d728a694aeee2837e2028003393",
          "url": "https://github.com/CGI-FR/PIMO/commit/df01e31d17b0c8b5d7531040d77af10759150c41"
        },
        "date": 1655814857886,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkPimoRun",
            "value": 181659,
            "unit": "ns/op\t    4138 B/op\t     120 allocs/op",
            "extra": "64302 times\n2 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge",
            "value": 3099108,
            "unit": "ns/op\t  628570 B/op\t    5489 allocs/op",
            "extra": "3802 times\n2 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "44274230+adrienaury@users.noreply.github.com",
            "name": "Adrien Aury",
            "username": "adrienaury"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "092e6a3f10405aec24bfb9601214d45bad2f859c",
          "message": "docs: update changelog",
          "timestamp": "2022-06-21T15:46:44+02:00",
          "tree_id": "00ff9b77398ea6e48894688584d5922ce04f2319",
          "url": "https://github.com/CGI-FR/PIMO/commit/092e6a3f10405aec24bfb9601214d45bad2f859c"
        },
        "date": 1655819462014,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkPimoRun",
            "value": 189069,
            "unit": "ns/op\t    3960 B/op\t     106 allocs/op",
            "extra": "58454 times\n2 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge",
            "value": 3381242,
            "unit": "ns/op\t  628831 B/op\t    5489 allocs/op",
            "extra": "3436 times\n2 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "44274230+adrienaury@users.noreply.github.com",
            "name": "Adrien Aury",
            "username": "adrienaury"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "88620b685336ff7fb48b9d193949c0f962d1fb81",
          "message": "feat(play): add crafted examples (#132)\n\n* fix(play): load script synchronously\r\n\r\n* perf(play): will this improve loading perf ?\r\n\r\n* style(play): prettify html code\r\n\r\n* feat(play): add examples links\r\n\r\n* feat(play): create examples\r\n\r\n* feat(play): fix NIR example\r\n\r\n* feat(play): fix examples links\r\n\r\n* feat(play): add SIRET generation example\r\n\r\n* feat(play): add anonymization by suppression ex.\r\n\r\n* feat(play): add anonymize technical ID\r\n\r\n* feat(play): fix typo\r\n\r\n* feat(play): add noise example\r\n\r\n* feat(play): add coherence non-reversible example\r\n\r\n* feat(play): add coherence by caches example\r\n\r\n* feat(play): add coherence by caches example\r\n\r\n* feat(play): add coherence by encryption example\r\n\r\n* feat(play): add last examples\r\n\r\n* feat(play): fix example\r\n\r\n* chore(play): fix build inject version\r\n\r\n* chore(play): fix ff1 example\r\n\r\n* chore(play): fix add noise example\r\n\r\n* feat(play): add a loading screen\r\n\r\n* feat(play): add a loading spinner\r\n\r\n* feat(play): add a refresh button\r\n\r\n* docs(play): update changelog\r\n\r\n* docs(play): update readme\r\n\r\n* docs(play): add missing image\r\n\r\n* docs(play): move image from docs to assets",
          "timestamp": "2022-06-23T22:44:33+02:00",
          "tree_id": "fca67767934e73a6bf8451280b9777e1a225a65e",
          "url": "https://github.com/CGI-FR/PIMO/commit/88620b685336ff7fb48b9d193949c0f962d1fb81"
        },
        "date": 1656017350190,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkPimoRun",
            "value": 209006,
            "unit": "ns/op\t    4119 B/op\t     120 allocs/op",
            "extra": "52954 times\n2 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge",
            "value": 3715995,
            "unit": "ns/op\t  627937 B/op\t    5430 allocs/op",
            "extra": "3286 times\n2 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "44274230+adrienaury@users.noreply.github.com",
            "name": "Adrien Aury",
            "username": "adrienaury"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "56768ac193ed05f0e6a4faafc7b61c57f50f8aa7",
          "message": "fix(jsonschema): add missing name definitions (#133)\n\n* fix(jsonschema): add missing name definitions\r\n\r\n* fix(jsonschema): update changelog",
          "timestamp": "2022-06-23T22:54:07+02:00",
          "tree_id": "0ed034b298499797cc1f28b51cb2a1abacd61796",
          "url": "https://github.com/CGI-FR/PIMO/commit/56768ac193ed05f0e6a4faafc7b61c57f50f8aa7"
        },
        "date": 1656017923879,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkPimoRun",
            "value": 213445,
            "unit": "ns/op\t    3990 B/op\t     106 allocs/op",
            "extra": "55321 times\n2 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge",
            "value": 3870151,
            "unit": "ns/op\t  628407 B/op\t    5488 allocs/op",
            "extra": "3158 times\n2 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "a5258a45f9e1a1edb71c5859ba095b78b0531552",
          "message": "chore(deps): bump github.com/stretchr/testify from 1.7.4 to 1.7.5 (#134)\n\nBumps [github.com/stretchr/testify](https://github.com/stretchr/testify) from 1.7.4 to 1.7.5.\r\n- [Release notes](https://github.com/stretchr/testify/releases)\r\n- [Commits](https://github.com/stretchr/testify/compare/v1.7.4...v1.7.5)\r\n\r\n---\r\nupdated-dependencies:\r\n- dependency-name: github.com/stretchr/testify\r\n  dependency-type: direct:production\r\n  update-type: version-update:semver-patch\r\n...\r\n\r\nSigned-off-by: dependabot[bot] <support@github.com>\r\n\r\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2022-06-24T08:05:00+02:00",
          "tree_id": "37d1dde1f4891665aa713f0a0114565d58db9774",
          "url": "https://github.com/CGI-FR/PIMO/commit/a5258a45f9e1a1edb71c5859ba095b78b0531552"
        },
        "date": 1656050952472,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkPimoRun",
            "value": 182125,
            "unit": "ns/op\t    4150 B/op\t     120 allocs/op",
            "extra": "63106 times\n2 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge",
            "value": 3188298,
            "unit": "ns/op\t  628643 B/op\t    5488 allocs/op",
            "extra": "3656 times\n2 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "youen.peron@cgi.com",
            "name": "Youen Péron",
            "username": "youen"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "79d6822c7e09325ea7c0040538374d7ad6424f10",
          "message": "fix(play): verbosity flag (#136)\n\n* fix(play): verbosity flag\r\n\r\n* docs(play): update changelog\r\n\r\nCo-authored-by: Adrien Aury <adrien.aury@cgi.com>",
          "timestamp": "2022-06-25T12:51:52+02:00",
          "tree_id": "f5978aab69d898d8f947d21b088134e6b24b2b69",
          "url": "https://github.com/CGI-FR/PIMO/commit/79d6822c7e09325ea7c0040538374d7ad6424f10"
        },
        "date": 1656154551460,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkPimoRun",
            "value": 181741,
            "unit": "ns/op\t    4032 B/op\t     106 allocs/op",
            "extra": "64550 times\n2 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge",
            "value": 3188911,
            "unit": "ns/op\t  628509 B/op\t    5488 allocs/op",
            "extra": "3763 times\n2 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "44274230+adrienaury@users.noreply.github.com",
            "name": "Adrien Aury",
            "username": "adrienaury"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "df7d47f42b4eb0ac73e723618642e8599021522e",
          "message": "feat(play): examples without reload (#135)\n\n* perf(play): dynamic example loading\r\n\r\n* perf(play): dynamic example loading\r\n\r\n* docs(play): update changelog\r\n\r\n* fix(play): reset link\r\n\r\n* docs(play): fix typo",
          "timestamp": "2022-06-25T12:58:28+02:00",
          "tree_id": "165659149b4701951570f9cf0a026f609955e878",
          "url": "https://github.com/CGI-FR/PIMO/commit/df7d47f42b4eb0ac73e723618642e8599021522e"
        },
        "date": 1656154931768,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkPimoRun",
            "value": 178863,
            "unit": "ns/op\t    4030 B/op\t     106 allocs/op",
            "extra": "64746 times\n2 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge",
            "value": 2990473,
            "unit": "ns/op\t  628476 B/op\t    5489 allocs/op",
            "extra": "3916 times\n2 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "1f032fa62e002082fcb7a88708918727954d1f91",
          "message": "chore(deps): bump github.com/stretchr/testify from 1.7.5 to 1.8.0 (#138)\n\nBumps [github.com/stretchr/testify](https://github.com/stretchr/testify) from 1.7.5 to 1.8.0.\r\n- [Release notes](https://github.com/stretchr/testify/releases)\r\n- [Commits](https://github.com/stretchr/testify/compare/v1.7.5...v1.8.0)\r\n\r\n---\r\nupdated-dependencies:\r\n- dependency-name: github.com/stretchr/testify\r\n  dependency-type: direct:production\r\n  update-type: version-update:semver-minor\r\n...\r\n\r\nSigned-off-by: dependabot[bot] <support@github.com>\r\n\r\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2022-06-30T09:46:25+02:00",
          "tree_id": "3240f0092170765d6810649dae6270b750333603",
          "url": "https://github.com/CGI-FR/PIMO/commit/1f032fa62e002082fcb7a88708918727954d1f91"
        },
        "date": 1656575421360,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkPimoRun",
            "value": 179830,
            "unit": "ns/op\t    4134 B/op\t     120 allocs/op",
            "extra": "64803 times\n2 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge",
            "value": 3057424,
            "unit": "ns/op\t  628518 B/op\t    5489 allocs/op",
            "extra": "3920 times\n2 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "89643755+giraud10@users.noreply.github.com",
            "name": "giraud10",
            "username": "giraud10"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "5065b42813066e06cbcc51ad0708a12fb92bd372",
          "message": "refactor(MaskFactory): takes as parameter a new structure (#141)\n\n* refactor(MaskFactory): takes as parameter a new structure\r\n\r\n* refactor: remove NewMaskFactoryConfiguration",
          "timestamp": "2022-07-05T14:44:28+02:00",
          "tree_id": "8031f6e68d38a3c436768422e6e3ae3c4b507e43",
          "url": "https://github.com/CGI-FR/PIMO/commit/5065b42813066e06cbcc51ad0708a12fb92bd372"
        },
        "date": 1657025358797,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkPimoRun",
            "value": 228676,
            "unit": "ns/op\t    4038 B/op\t     106 allocs/op",
            "extra": "50997 times\n2 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge",
            "value": 3865152,
            "unit": "ns/op\t  628553 B/op\t    5489 allocs/op",
            "extra": "3068 times\n2 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "89643755+giraud10@users.noreply.github.com",
            "name": "giraud10",
            "username": "giraud10"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "ddd3337959282f6b92b5c87645d2f0c0730d8be4",
          "message": "feat: enrich template functions by yaml definition (#139)\n\n* test: add tests venom\r\n\r\n* feat: add package script\r\n\r\n* feat: remove duplicate code\r\n\r\n* feat: add functions to MaskFactoryConfiguration\r\n\r\n* feat: add new Function struct\r\n\r\n* feat: update Function struct\r\n\r\n* feat: add package functions\r\n\r\n* feat: manage errors\r\n\r\n* feat: change Params struct\r\n\r\n* test: add venom test for string and boolean parameter\r\n\r\n* docs: update README and CHANGELOG\r\n\r\n* test: add test venom (define multiple functions)\r\n\r\n* feat(functions): fix multiple funcs bug\r\n\r\n* feat(functions): fix venom test\r\n\r\n* feat(functions): fix venom bug ...\r\n\r\n* refactor(functions): simplify code\r\n\r\n* style(functions): fix linting error\r\n\r\n* fix(functions): fix string param\r\n\r\n* fix(functions): fix param interpreter\r\n\r\n* test: add function in test bench (#143)\r\n\r\n* test(functions): update code\r\n\r\n* test(functions): remove type and returns\r\n\r\n* fix(functions): Inf and NaN cases\r\n\r\n* fix(functions): remove pow function\r\n\r\n* fix(functions): linting\r\n\r\nCo-authored-by: Adrien Aury <adrien.aury@cgi.com>\r\nCo-authored-by: Youen Péron <youen.peron@cgi.com>",
          "timestamp": "2022-07-15T16:29:14+02:00",
          "tree_id": "febe595ab963eebeae10f9cb1888e03482e9b3b0",
          "url": "https://github.com/CGI-FR/PIMO/commit/ddd3337959282f6b92b5c87645d2f0c0730d8be4"
        },
        "date": 1657895594530,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkPimoRun",
            "value": 263698,
            "unit": "ns/op\t   16691 B/op\t     204 allocs/op",
            "extra": "44097 times\n2 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge",
            "value": 3445417,
            "unit": "ns/op\t  691978 B/op\t    5951 allocs/op",
            "extra": "3400 times\n2 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "2c370cb06f1a29ed5c5dec502a5cc7d852fe8a08",
          "message": "chore(deps): bump github.com/invopop/jsonschema from 0.4.0 to 0.5.0 (#142)\n\n* chore(deps): bump github.com/invopop/jsonschema from 0.4.0 to 0.5.0\r\n\r\nBumps [github.com/invopop/jsonschema](https://github.com/invopop/jsonschema) from 0.4.0 to 0.5.0.\r\n- [Release notes](https://github.com/invopop/jsonschema/releases)\r\n- [Commits](https://github.com/invopop/jsonschema/compare/v0.4.0...v0.5.0)\r\n\r\n---\r\nupdated-dependencies:\r\n- dependency-name: github.com/invopop/jsonschema\r\n  dependency-type: direct:production\r\n  update-type: version-update:semver-minor\r\n...\r\n\r\nSigned-off-by: dependabot[bot] <support@github.com>\r\n\r\n* chore(deps): update jsonschema\r\n\r\n* chore(deps): fix regression in jsonschema\r\n\r\n* fix(deps): linting\r\n\r\n* fix(deps): missing json tags\r\n\r\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>\r\nCo-authored-by: Adrien Aury <adrien.aury@cgi.com>\r\nCo-authored-by: Adrien Aury <44274230+adrienaury@users.noreply.github.com>",
          "timestamp": "2022-07-15T17:25:42+02:00",
          "tree_id": "7fa54a8bd7e8092930147f3ae04586eb7fa6d149",
          "url": "https://github.com/CGI-FR/PIMO/commit/2c370cb06f1a29ed5c5dec502a5cc7d852fe8a08"
        },
        "date": 1657899051422,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkPimoRun",
            "value": 333939,
            "unit": "ns/op\t   16574 B/op\t     186 allocs/op",
            "extra": "34602 times\n2 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge",
            "value": 4456569,
            "unit": "ns/op\t  692271 B/op\t    6014 allocs/op",
            "extra": "2892 times\n2 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "44274230+adrienaury@users.noreply.github.com",
            "name": "Adrien Aury",
            "username": "adrienaury"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "66efd5b7252421f000c1aeae3cc00668491db7ba",
          "message": "feat(templatemasks): masks functions in templates (#65)\n\n* feat(templatemasks): wip proposal\r\n\r\n* feat(templatemasks): fix randomization\r\n\r\n* feat(templatemasks): test randomization\r\n\r\n* feat(template): fix template mask functions\r\n\r\n* Update masking_template.yml\r\n\r\n* fix(templatemasks): template mask seed\r\n\r\n* test(templatemasks): fix venom test\r\n\r\n* feat(template): use seeder in template\r\n\r\n* chore(ci): fix GitHub env vars\r\n\r\n* chore(ci): fix GitHub env vars\r\n\r\n* feat(templatemasks): impl randomChoices\r\n\r\n* feat(templatemasks): impl randomChoiceInUri\r\n\r\n* feat(templatemasks): impl randomInt\r\n\r\n* feat(templatemasks): impl randomDecimal\r\n\r\n* feat(templatemasks): impl command\r\n\r\n* feat(templatemasks): impl weightedChoice\r\n\r\n* fix(play): disallow mask Command in `masks` prop\r\n\r\n* feat(templatemasks): disallow MaskCommand in play\r\n\r\n* feat(templatemasks): impl hash\r\n\r\n* feat(templatemasks): impl hashInURI\r\n\r\n* feat(templatemasks): impl randDate\r\n\r\n* feat(templatemasks): impl duration\r\n\r\n* feat(templatemasks): impl dateparser\r\n\r\n* feat(templatemasks): impl randdura\r\n\r\n* feat(templatemasks): impl ff1\r\n\r\n* feat(templatemasks): impl range\r\n\r\n* feat(templatemasks): impl luhn + transcode\r\n\r\n* docs(templatemasks): readme + changelog\r\n\r\n* feat(templatemasks): simplify code",
          "timestamp": "2022-07-29T16:05:11+02:00",
          "tree_id": "aa2e3becd160e6f3e1033df1a310482a26850aa0",
          "url": "https://github.com/CGI-FR/PIMO/commit/66efd5b7252421f000c1aeae3cc00668491db7ba"
        },
        "date": 1659103815651,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkPimoRun",
            "value": 325642,
            "unit": "ns/op\t   16585 B/op\t     186 allocs/op",
            "extra": "34093 times\n2 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge",
            "value": 4331854,
            "unit": "ns/op\t  692444 B/op\t    6014 allocs/op",
            "extra": "2678 times\n2 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "89643755+giraud10@users.noreply.github.com",
            "name": "giraud10",
            "username": "giraud10"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "bf2c6dca3eec616e41841eb1b293afad23cd8be7",
          "message": "feat(play): save masking.yml on ctrl+s (#153)\n\n* feat(play): PIMO Play save masking.yml on ctrl+s\r\n\r\n* fix(play): masking default filename\r\n\r\nCo-authored-by: laam2022 <109791240+laam2022@users.noreply.github.com>\r\nCo-authored-by: Adrien Aury <44274230+adrienaury@users.noreply.github.com>",
          "timestamp": "2022-07-29T16:43:12+02:00",
          "tree_id": "adabfd943cd640db8740b887de4f534a2387e87a",
          "url": "https://github.com/CGI-FR/PIMO/commit/bf2c6dca3eec616e41841eb1b293afad23cd8be7"
        },
        "date": 1659106030976,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkPimoRun",
            "value": 258815,
            "unit": "ns/op\t   16681 B/op\t     204 allocs/op",
            "extra": "44730 times\n2 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge",
            "value": 3297541,
            "unit": "ns/op\t  692325 B/op\t    6014 allocs/op",
            "extra": "3590 times\n2 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "9f290bb78127ca3b8897e03c31f73e5f274991df",
          "message": "chore(deps): bump terser from 5.14.1 to 5.14.2 in /web/play (#157)\n\nBumps [terser](https://github.com/terser/terser) from 5.14.1 to 5.14.2.\r\n- [Release notes](https://github.com/terser/terser/releases)\r\n- [Changelog](https://github.com/terser/terser/blob/master/CHANGELOG.md)\r\n- [Commits](https://github.com/terser/terser/compare/v5.14.1...v5.14.2)\r\n\r\n---\r\nupdated-dependencies:\r\n- dependency-name: terser\r\n  dependency-type: indirect\r\n...\r\n\r\nSigned-off-by: dependabot[bot] <support@github.com>\r\n\r\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2022-07-29T17:27:16+02:00",
          "tree_id": "7b916ce70e99f0970d31974937716a991c6a47ad",
          "url": "https://github.com/CGI-FR/PIMO/commit/9f290bb78127ca3b8897e03c31f73e5f274991df"
        },
        "date": 1659108741122,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkPimoRun",
            "value": 339359,
            "unit": "ns/op\t   16591 B/op\t     186 allocs/op",
            "extra": "33786 times\n2 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge",
            "value": 4345496,
            "unit": "ns/op\t  692367 B/op\t    6014 allocs/op",
            "extra": "2731 times\n2 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "44274230+adrienaury@users.noreply.github.com",
            "name": "Adrien Aury",
            "username": "adrienaury"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "df633f7c151dec0d2037cfed5f4573b3dd9fcace",
          "message": "fix(jsonschema): preserve notInCache (#156)\n\n* fix(jsonschema): preserve notInCache\r\n\r\n* fix(jsonschema): preserve notInCache\r\n\r\n* fix(jsonschema): preserve notInCache",
          "timestamp": "2022-08-02T10:05:45+02:00",
          "tree_id": "b30d2c0af877fa0609e6b47ea4574435e76414f2",
          "url": "https://github.com/CGI-FR/PIMO/commit/df633f7c151dec0d2037cfed5f4573b3dd9fcace"
        },
        "date": 1659427799095,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkPimoRun",
            "value": 266382,
            "unit": "ns/op\t   16690 B/op\t     204 allocs/op",
            "extra": "44134 times\n2 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge",
            "value": 3561563,
            "unit": "ns/op\t  692071 B/op\t    6013 allocs/op",
            "extra": "3103 times\n2 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "67e1887c2c5f8f81ff8417e7a6d560d14f4de293",
          "message": "chore(deps): bump github.com/invopop/jsonschema from 0.5.0 to 0.6.0 (#158)\n\n* chore(deps): bump github.com/invopop/jsonschema from 0.5.0 to 0.6.0\r\n\r\nBumps [github.com/invopop/jsonschema](https://github.com/invopop/jsonschema) from 0.5.0 to 0.6.0.\r\n- [Release notes](https://github.com/invopop/jsonschema/releases)\r\n- [Commits](https://github.com/invopop/jsonschema/compare/v0.5.0...v0.6.0)\r\n\r\n---\r\nupdated-dependencies:\r\n- dependency-name: github.com/invopop/jsonschema\r\n  dependency-type: direct:production\r\n  update-type: version-update:semver-minor\r\n...\r\n\r\nSigned-off-by: dependabot[bot] <support@github.com>\r\n\r\n* fix: https json schema\r\n\r\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>\r\nCo-authored-by: Adrien Aury <44274230+adrienaury@users.noreply.github.com>",
          "timestamp": "2022-08-04T17:01:56+02:00",
          "tree_id": "f7a00cc164718ca50ea5d54f5a94ef2caa9cfdc8",
          "url": "https://github.com/CGI-FR/PIMO/commit/67e1887c2c5f8f81ff8417e7a6d560d14f4de293"
        },
        "date": 1659625558478,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkPimoRun",
            "value": 258088,
            "unit": "ns/op\t   16673 B/op\t     204 allocs/op",
            "extra": "45289 times\n2 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge",
            "value": 3318628,
            "unit": "ns/op\t  692287 B/op\t    6013 allocs/op",
            "extra": "3588 times\n2 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "youen.peron@cgi.com",
            "name": "Youen Péron",
            "username": "youen"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "4fce58d58ee0598daf373446f54c93a23bd46b7e",
          "message": "Merge pull request #159 from CGI-FR/154-proposal-pimo-play-add-mermaid-view\n\nfeat(mermaid): adds a tab to visualize a mermaid graph of the masking",
          "timestamp": "2022-08-16T16:34:45+02:00",
          "tree_id": "8c6ef863f659d0fd5b6256c943499de2b7b8a7f8",
          "url": "https://github.com/CGI-FR/PIMO/commit/4fce58d58ee0598daf373446f54c93a23bd46b7e"
        },
        "date": 1661883525986,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkPimoRun",
            "value": 258095,
            "unit": "ns/op\t   16685 B/op\t     204 allocs/op",
            "extra": "44450 times\n2 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge",
            "value": 3289246,
            "unit": "ns/op\t  692307 B/op\t    6014 allocs/op",
            "extra": "3567 times\n2 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "youen.peron@cgi.com",
            "name": "Youen Péron",
            "username": "youen"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "630c8f0817358606c536b9486e03a1127c9e1c0d",
          "message": "docs(maskingdata): add list in readme (#163)\n\n* docs(maskingdata): add list in readme\r\n\r\n* Update README.md",
          "timestamp": "2022-09-23T16:23:02+02:00",
          "tree_id": "9165477bd45a3f033bd0de52418a4fee7357bcb1",
          "url": "https://github.com/CGI-FR/PIMO/commit/630c8f0817358606c536b9486e03a1127c9e1c0d"
        },
        "date": 1663943318439,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkPimoRun",
            "value": 355172,
            "unit": "ns/op\t   16734 B/op\t     204 allocs/op",
            "extra": "33114 times\n2 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge",
            "value": 4469778,
            "unit": "ns/op\t  692273 B/op\t    6013 allocs/op",
            "extra": "2820 times\n2 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "b7a113694e4b0a349137717cde24c5b837a39c2e",
          "message": "chore(deps): bump github.com/mattn/go-isatty from 0.0.14 to 0.0.16 (#162)\n\nBumps [github.com/mattn/go-isatty](https://github.com/mattn/go-isatty) from 0.0.14 to 0.0.16.\r\n- [Release notes](https://github.com/mattn/go-isatty/releases)\r\n- [Commits](https://github.com/mattn/go-isatty/compare/v0.0.14...v0.0.16)\r\n\r\n---\r\nupdated-dependencies:\r\n- dependency-name: github.com/mattn/go-isatty\r\n  dependency-type: direct:production\r\n  update-type: version-update:semver-patch\r\n...\r\n\r\nSigned-off-by: dependabot[bot] <support@github.com>\r\n\r\nSigned-off-by: dependabot[bot] <support@github.com>\r\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>\r\nCo-authored-by: Adrien Aury <44274230+adrienaury@users.noreply.github.com>",
          "timestamp": "2022-09-23T16:28:47+02:00",
          "tree_id": "a68d5eb4b1ef7e3dfad3b3bda46ca87bf6b49a88",
          "url": "https://github.com/CGI-FR/PIMO/commit/b7a113694e4b0a349137717cde24c5b837a39c2e"
        },
        "date": 1663943650757,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkPimoRun",
            "value": 346400,
            "unit": "ns/op\t   16741 B/op\t     204 allocs/op",
            "extra": "32805 times\n2 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge",
            "value": 4550515,
            "unit": "ns/op\t  692439 B/op\t    6013 allocs/op",
            "extra": "2632 times\n2 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "03a5593b11bb89b80d1435d96b245c28154259ae",
          "message": "chore(deps): bump github.com/labstack/echo/v4 from 4.7.2 to 4.9.0 (#166)\n\nBumps [github.com/labstack/echo/v4](https://github.com/labstack/echo) from 4.7.2 to 4.9.0.\r\n- [Release notes](https://github.com/labstack/echo/releases)\r\n- [Changelog](https://github.com/labstack/echo/blob/master/CHANGELOG.md)\r\n- [Commits](https://github.com/labstack/echo/compare/v4.7.2...v4.9.0)\r\n\r\n---\r\nupdated-dependencies:\r\n- dependency-name: github.com/labstack/echo/v4\r\n  dependency-type: direct:production\r\n  update-type: version-update:semver-minor\r\n...\r\n\r\nSigned-off-by: dependabot[bot] <support@github.com>\r\n\r\nSigned-off-by: dependabot[bot] <support@github.com>\r\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2022-09-27T14:22:09+02:00",
          "tree_id": "069bb4b599207d906106b7857e9327c0e4e8e4cd",
          "url": "https://github.com/CGI-FR/PIMO/commit/03a5593b11bb89b80d1435d96b245c28154259ae"
        },
        "date": 1664281597611,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkPimoRun",
            "value": 264034,
            "unit": "ns/op\t   16559 B/op\t     186 allocs/op",
            "extra": "44317 times\n2 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge",
            "value": 3503285,
            "unit": "ns/op\t  692541 B/op\t    6014 allocs/op",
            "extra": "3360 times\n2 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "44274230+adrienaury@users.noreply.github.com",
            "name": "Adrien Aury",
            "username": "adrienaury"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "c7961b3b906386e11e0691f4375541a575928003",
          "message": "fix(functions): use functions inside a pipe (#168)\n\n* fix(functions): use fn inside a pipe venom test\r\n\r\n* fix(functions): use fn inside a pipe\r\n\r\n* fix(functions): update changelog",
          "timestamp": "2022-09-27T15:24:43+02:00",
          "tree_id": "f51357eade0281ba4b0a27be47ef9c4bdfde61dc",
          "url": "https://github.com/CGI-FR/PIMO/commit/c7961b3b906386e11e0691f4375541a575928003"
        },
        "date": 1664285387799,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkPimoRun",
            "value": 318305,
            "unit": "ns/op\t   16670 B/op\t     204 allocs/op",
            "extra": "36250 times\n2 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge",
            "value": 4348358,
            "unit": "ns/op\t  691821 B/op\t    5951 allocs/op",
            "extra": "2856 times\n2 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "youen.peron@cgi.com",
            "name": "Youen Péron",
            "username": "youen"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "23fd07fb5411982c66ca1e5b81bfb7f1143033b2",
          "message": "Merge pull request #169 from CGI-FR/test-elm\n\nrefactor(play): use elm framework",
          "timestamp": "2022-10-07T15:23:16+02:00",
          "tree_id": "8dd3a21c58ad7c6bfbfce584be78c4b204bedde5",
          "url": "https://github.com/CGI-FR/PIMO/commit/23fd07fb5411982c66ca1e5b81bfb7f1143033b2"
        },
        "date": 1665149404874,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkPimoRun",
            "value": 258460,
            "unit": "ns/op\t   16547 B/op\t     186 allocs/op",
            "extra": "45134 times\n2 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge",
            "value": 3282001,
            "unit": "ns/op\t  692253 B/op\t    6013 allocs/op",
            "extra": "3552 times\n2 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "youen.peron@cgi.com",
            "name": "Youen Péron",
            "username": "youen"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "5e5426a1ae69e10c3c0bc8bfd4de1edb0ea646b4",
          "message": "Update package.json (#170)\n\n* Update package.json\r\n\r\n* fix(play): remove unsed dependences",
          "timestamp": "2022-10-10T09:37:53+02:00",
          "tree_id": "3d200145256dedcc2f7502ec8480302bff3e4cb7",
          "url": "https://github.com/CGI-FR/PIMO/commit/5e5426a1ae69e10c3c0bc8bfd4de1edb0ea646b4"
        },
        "date": 1665387953313,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkPimoRun",
            "value": 329077,
            "unit": "ns/op\t   16682 B/op\t     204 allocs/op",
            "extra": "35593 times\n2 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge",
            "value": 4217704,
            "unit": "ns/op\t  692222 B/op\t    6014 allocs/op",
            "extra": "2955 times\n2 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "youen.peron@cgi.com",
            "name": "Youen Péron",
            "username": "youen"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "4ab438192d9a24c1cf38a4b6aa9c3d02ca9caaf1",
          "message": "Merge pull request #175 from CGI-FR/171-proposal-pimo-play-save-masking-with-ctrl+s\n\nfeat(play): save masking with ctrl+s",
          "timestamp": "2022-10-17T11:05:58+02:00",
          "tree_id": "5ff46e5892fdc004faa29992d170b8ac85e366c9",
          "url": "https://github.com/CGI-FR/PIMO/commit/4ab438192d9a24c1cf38a4b6aa9c3d02ca9caaf1"
        },
        "date": 1665997958794,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkPimoRun",
            "value": 200423,
            "unit": "ns/op\t   16740 B/op\t     204 allocs/op",
            "extra": "51624 times\n2 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge",
            "value": 2856603,
            "unit": "ns/op\t  692515 B/op\t    6013 allocs/op",
            "extra": "4201 times\n2 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "youen.peron@cgi.com",
            "name": "Youen Péron",
            "username": "youen"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "6890dcf0c4860c227b82f3839ec062a702a65431",
          "message": "Merge pull request #181 from CGI-FR/chore-badges-proposal\n\nchore: badges proposal in README",
          "timestamp": "2022-11-13T17:10:37+01:00",
          "tree_id": "9dae54eb190ec0d8932b5eb7e39dba4ab89c7fa1",
          "url": "https://github.com/CGI-FR/PIMO/commit/6890dcf0c4860c227b82f3839ec062a702a65431"
        },
        "date": 1668356365120,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkPimoRun",
            "value": 341696,
            "unit": "ns/op\t   16696 B/op\t     204 allocs/op",
            "extra": "34894 times\n2 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge",
            "value": 4425704,
            "unit": "ns/op\t  692410 B/op\t    6014 allocs/op",
            "extra": "2773 times\n2 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "8ae4850b9268a332f4bd91345e474f2892f70498",
          "message": "chore(deps): bump loader-utils from 1.4.0 to 1.4.2 in /web/play (#182)\n\nBumps [loader-utils](https://github.com/webpack/loader-utils) from 1.4.0 to 1.4.2.\r\n- [Release notes](https://github.com/webpack/loader-utils/releases)\r\n- [Changelog](https://github.com/webpack/loader-utils/blob/v1.4.2/CHANGELOG.md)\r\n- [Commits](https://github.com/webpack/loader-utils/compare/v1.4.0...v1.4.2)\r\n\r\n---\r\nupdated-dependencies:\r\n- dependency-name: loader-utils\r\n  dependency-type: indirect\r\n...\r\n\r\nSigned-off-by: dependabot[bot] <support@github.com>\r\n\r\nSigned-off-by: dependabot[bot] <support@github.com>\r\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2022-11-16T18:46:01+01:00",
          "tree_id": "0cb36d2cade9124e97055707203cb3f0aef7c5b5",
          "url": "https://github.com/CGI-FR/PIMO/commit/8ae4850b9268a332f4bd91345e474f2892f70498"
        },
        "date": 1668621239315,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkPimoRun",
            "value": 317126,
            "unit": "ns/op\t   16551 B/op\t     186 allocs/op",
            "extra": "35762 times\n2 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge",
            "value": 4125308,
            "unit": "ns/op\t  692119 B/op\t    6013 allocs/op",
            "extra": "3061 times\n2 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "a678fbd3994ada53eee6a620967b533da5f74d18",
          "message": "chore(deps): bump github.com/spf13/cobra from 1.5.0 to 1.6.1 (#180)\n\nBumps [github.com/spf13/cobra](https://github.com/spf13/cobra) from 1.5.0 to 1.6.1.\r\n- [Release notes](https://github.com/spf13/cobra/releases)\r\n- [Commits](https://github.com/spf13/cobra/compare/v1.5.0...v1.6.1)\r\n\r\n---\r\nupdated-dependencies:\r\n- dependency-name: github.com/spf13/cobra\r\n  dependency-type: direct:production\r\n  update-type: version-update:semver-minor\r\n...\r\n\r\nSigned-off-by: dependabot[bot] <support@github.com>\r\n\r\nSigned-off-by: dependabot[bot] <support@github.com>\r\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2022-11-16T20:39:20+01:00",
          "tree_id": "9cc16be1d63a752dcc1b9a9918d52a7f161c6b1e",
          "url": "https://github.com/CGI-FR/PIMO/commit/a678fbd3994ada53eee6a620967b533da5f74d18"
        },
        "date": 1668627981622,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkPimoRun",
            "value": 262741,
            "unit": "ns/op\t   16565 B/op\t     186 allocs/op",
            "extra": "43982 times\n2 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge",
            "value": 3479319,
            "unit": "ns/op\t  692438 B/op\t    6013 allocs/op",
            "extra": "3463 times\n2 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "7a5476a5afafc877fbedc689d9c8f52a2d40a481",
          "message": "chore(deps): bump github.com/labstack/echo/v4 from 4.9.0 to 4.9.1 (#174)\n\nBumps [github.com/labstack/echo/v4](https://github.com/labstack/echo) from 4.9.0 to 4.9.1.\r\n- [Release notes](https://github.com/labstack/echo/releases)\r\n- [Changelog](https://github.com/labstack/echo/blob/master/CHANGELOG.md)\r\n- [Commits](https://github.com/labstack/echo/compare/v4.9.0...v4.9.1)\r\n\r\n---\r\nupdated-dependencies:\r\n- dependency-name: github.com/labstack/echo/v4\r\n  dependency-type: direct:production\r\n  update-type: version-update:semver-patch\r\n...\r\n\r\nSigned-off-by: dependabot[bot] <support@github.com>\r\n\r\nSigned-off-by: dependabot[bot] <support@github.com>\r\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2022-11-16T20:48:05+01:00",
          "tree_id": "8ebf1ed16365c84026918e6fd847423a80625f38",
          "url": "https://github.com/CGI-FR/PIMO/commit/7a5476a5afafc877fbedc689d9c8f52a2d40a481"
        },
        "date": 1668628492741,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkPimoRun",
            "value": 262973,
            "unit": "ns/op\t   16688 B/op\t     204 allocs/op",
            "extra": "44296 times\n2 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge",
            "value": 3477047,
            "unit": "ns/op\t  692505 B/op\t    6014 allocs/op",
            "extra": "3392 times\n2 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "5e1b6130bca89d50cdce0fe8aa905a92a3f8386a",
          "message": "chore(deps): bump github.com/stretchr/testify from 1.8.0 to 1.8.1 (#179)\n\nBumps [github.com/stretchr/testify](https://github.com/stretchr/testify) from 1.8.0 to 1.8.1.\r\n- [Release notes](https://github.com/stretchr/testify/releases)\r\n- [Commits](https://github.com/stretchr/testify/compare/v1.8.0...v1.8.1)\r\n\r\n---\r\nupdated-dependencies:\r\n- dependency-name: github.com/stretchr/testify\r\n  dependency-type: direct:production\r\n  update-type: version-update:semver-patch\r\n...\r\n\r\nSigned-off-by: dependabot[bot] <support@github.com>\r\n\r\nSigned-off-by: dependabot[bot] <support@github.com>\r\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2022-11-16T20:58:00+01:00",
          "tree_id": "0335470ddd84e0bcbdc050db89067c2494a79932",
          "url": "https://github.com/CGI-FR/PIMO/commit/5e1b6130bca89d50cdce0fe8aa905a92a3f8386a"
        },
        "date": 1668629206303,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkPimoRun",
            "value": 355903,
            "unit": "ns/op\t   16754 B/op\t     204 allocs/op",
            "extra": "32241 times\n2 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge",
            "value": 4617451,
            "unit": "ns/op\t  692554 B/op\t    6014 allocs/op",
            "extra": "2545 times\n2 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "2bc60c7063f8dc28897f67dc577e3dd86adc6f06",
          "message": "chore(deps): bump github.com/rs/zerolog from 1.27.0 to 1.28.0 (#165)\n\n* chore(deps): bump github.com/rs/zerolog from 1.27.0 to 1.28.0\r\n\r\nBumps [github.com/rs/zerolog](https://github.com/rs/zerolog) from 1.27.0 to 1.28.0.\r\n- [Release notes](https://github.com/rs/zerolog/releases)\r\n- [Commits](https://github.com/rs/zerolog/compare/v1.27.0...v1.28.0)\r\n\r\n---\r\nupdated-dependencies:\r\n- dependency-name: github.com/rs/zerolog\r\n  dependency-type: direct:production\r\n  update-type: version-update:semver-minor\r\n...\r\n\r\nSigned-off-by: dependabot[bot] <support@github.com>\r\n\r\n* chore: fix problem with overlog\r\n\r\nSigned-off-by: dependabot[bot] <support@github.com>\r\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>\r\nCo-authored-by: Adrien Aury <adrien.aury@cgi.com>",
          "timestamp": "2022-11-16T22:44:55+01:00",
          "tree_id": "6e22d1481eee17fa2c3c2c6ec01a7090fb670354",
          "url": "https://github.com/CGI-FR/PIMO/commit/2bc60c7063f8dc28897f67dc577e3dd86adc6f06"
        },
        "date": 1668635491161,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkPimoRun",
            "value": 30187,
            "unit": "ns/op\t   16465 B/op\t     168 allocs/op",
            "extra": "381698 times\n2 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge",
            "value": 1977000,
            "unit": "ns/op\t  691423 B/op\t    5890 allocs/op",
            "extra": "5658 times\n2 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "4204a97d89d83bc46b3ca6ff077a8ff5c634cc3e",
          "message": "chore(deps): bump github.com/invopop/jsonschema from 0.6.0 to 0.7.0 (#184)\n\nBumps [github.com/invopop/jsonschema](https://github.com/invopop/jsonschema) from 0.6.0 to 0.7.0.\r\n- [Release notes](https://github.com/invopop/jsonschema/releases)\r\n- [Commits](https://github.com/invopop/jsonschema/compare/v0.6.0...v0.7.0)\r\n\r\n---\r\nupdated-dependencies:\r\n- dependency-name: github.com/invopop/jsonschema\r\n  dependency-type: direct:production\r\n  update-type: version-update:semver-minor\r\n...\r\n\r\nSigned-off-by: dependabot[bot] <support@github.com>\r\n\r\nSigned-off-by: dependabot[bot] <support@github.com>\r\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2022-11-17T07:49:38+01:00",
          "tree_id": "2769ba81b92a7aac5af6524c22954c05c505f6a0",
          "url": "https://github.com/CGI-FR/PIMO/commit/4204a97d89d83bc46b3ca6ff077a8ff5c634cc3e"
        },
        "date": 1668668276927,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkPimoRun",
            "value": 36033,
            "unit": "ns/op\t   16446 B/op\t     168 allocs/op",
            "extra": "313292 times\n2 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge",
            "value": 2582182,
            "unit": "ns/op\t  691508 B/op\t    5890 allocs/op",
            "extra": "4396 times\n2 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "e07c036787e3659f9294fcb452b796e269f16642",
          "message": "chore(deps): bump github.com/goccy/go-yaml from 1.9.5 to 1.9.6 (#183)\n\nBumps [github.com/goccy/go-yaml](https://github.com/goccy/go-yaml) from 1.9.5 to 1.9.6.\r\n- [Release notes](https://github.com/goccy/go-yaml/releases)\r\n- [Changelog](https://github.com/goccy/go-yaml/blob/master/CHANGELOG.md)\r\n- [Commits](https://github.com/goccy/go-yaml/compare/v1.9.5...v1.9.6)\r\n\r\n---\r\nupdated-dependencies:\r\n- dependency-name: github.com/goccy/go-yaml\r\n  dependency-type: direct:production\r\n  update-type: version-update:semver-patch\r\n...\r\n\r\nSigned-off-by: dependabot[bot] <support@github.com>\r\n\r\nSigned-off-by: dependabot[bot] <support@github.com>\r\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2022-11-17T08:29:50+01:00",
          "tree_id": "1b99e8e2e82cb07d33d2df4e3f25e2632944ea73",
          "url": "https://github.com/CGI-FR/PIMO/commit/e07c036787e3659f9294fcb452b796e269f16642"
        },
        "date": 1668670665730,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkPimoRun",
            "value": 36322,
            "unit": "ns/op\t   16436 B/op\t     168 allocs/op",
            "extra": "317658 times\n2 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge",
            "value": 2487725,
            "unit": "ns/op\t  691323 B/op\t    5889 allocs/op",
            "extra": "4664 times\n2 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "2c09b0ff451edda82a7b0d612e9c0ed70600d6e7",
          "message": "chore(deps): bump golang.org/x/text from 0.3.7 to 0.4.0 (#177)\n\n* chore(deps): bump golang.org/x/text from 0.3.7 to 0.4.0\r\n\r\nBumps [golang.org/x/text](https://github.com/golang/text) from 0.3.7 to 0.4.0.\r\n- [Release notes](https://github.com/golang/text/releases)\r\n- [Commits](https://github.com/golang/text/compare/v0.3.7...v0.4.0)\r\n\r\n---\r\nupdated-dependencies:\r\n- dependency-name: golang.org/x/text\r\n  dependency-type: direct:production\r\n  update-type: version-update:semver-minor\r\n...\r\n\r\nSigned-off-by: dependabot[bot] <support@github.com>\r\n\r\n* chore: fix deps\r\n\r\nSigned-off-by: dependabot[bot] <support@github.com>\r\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>\r\nCo-authored-by: Adrien Aury <adrien.aury@cgi.com>",
          "timestamp": "2022-11-17T18:48:48+01:00",
          "tree_id": "73bb023204b48faa79ed15cbad5af46c5b56c077",
          "url": "https://github.com/CGI-FR/PIMO/commit/2c09b0ff451edda82a7b0d612e9c0ed70600d6e7"
        },
        "date": 1668707729729,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkPimoRun",
            "value": 30582,
            "unit": "ns/op\t   16470 B/op\t     168 allocs/op",
            "extra": "379284 times\n2 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge",
            "value": 2007438,
            "unit": "ns/op\t  691502 B/op\t    5890 allocs/op",
            "extra": "5570 times\n2 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "e0789adaec2b445fd0a06755bbf448f9f6ec2ca5",
          "message": "chore(deps): bump github.com/Masterminds/sprig/v3 from 3.2.2 to 3.2.3 (#187)\n\nBumps [github.com/Masterminds/sprig/v3](https://github.com/Masterminds/sprig) from 3.2.2 to 3.2.3.\r\n- [Release notes](https://github.com/Masterminds/sprig/releases)\r\n- [Changelog](https://github.com/Masterminds/sprig/blob/master/CHANGELOG.md)\r\n- [Commits](https://github.com/Masterminds/sprig/compare/v3.2.2...v3.2.3)\r\n\r\n---\r\nupdated-dependencies:\r\n- dependency-name: github.com/Masterminds/sprig/v3\r\n  dependency-type: direct:production\r\n  update-type: version-update:semver-patch\r\n...\r\n\r\nSigned-off-by: dependabot[bot] <support@github.com>\r\n\r\nSigned-off-by: dependabot[bot] <support@github.com>\r\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2022-11-30T09:35:21+01:00",
          "tree_id": "6e81f27508a3dcedc5b8b2d4fdd38e4e6acff710",
          "url": "https://github.com/CGI-FR/PIMO/commit/e0789adaec2b445fd0a06755bbf448f9f6ec2ca5"
        },
        "date": 1669797742720,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkPimoRun",
            "value": 31164,
            "unit": "ns/op\t   16473 B/op\t     168 allocs/op",
            "extra": "377970 times\n2 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge",
            "value": 2109329,
            "unit": "ns/op\t  691806 B/op\t    5890 allocs/op",
            "extra": "4990 times\n2 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "44274230+adrienaury@users.noreply.github.com",
            "name": "Adrien Aury",
            "username": "adrienaury"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "b222ede0bb6c7ec168b64f56b530dddaf5aff5ed",
          "message": "Update README.md",
          "timestamp": "2022-12-16T17:19:35+01:00",
          "tree_id": "87350098c0a505180b8bede1bdf5e7bbf8041335",
          "url": "https://github.com/CGI-FR/PIMO/commit/b222ede0bb6c7ec168b64f56b530dddaf5aff5ed"
        },
        "date": 1671208010711,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkPimoRun",
            "value": 31985,
            "unit": "ns/op\t   16490 B/op\t     168 allocs/op",
            "extra": "364989 times\n2 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge",
            "value": 2163939,
            "unit": "ns/op\t  691659 B/op\t    5889 allocs/op",
            "extra": "5145 times\n2 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "44274230+adrienaury@users.noreply.github.com",
            "name": "Adrien Aury",
            "username": "adrienaury"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "798f91d7e0852b95840adfb7b33d1b0cc692a6e8",
          "message": "chore(devcontainer): upgrade to go 1.19 (#185)\n\n* chore(devcontainer): upgrade to go 1.19\r\n\r\n* chore: fix git init\r\n\r\n* test: fix default timezone pb in venom tests\r\n\r\n* chore: adapt release test command for go 1.18\r\n\r\nsee: https://goreleaser.com/customization/build/#why-is-there-a-_v1-suffix-on-amd64-builds\r\n\r\n* chore: resynchronize gosum",
          "timestamp": "2023-02-03T02:12:20+01:00",
          "tree_id": "bb1807b45e5342414f55b5f5359531a02ce98055",
          "url": "https://github.com/CGI-FR/PIMO/commit/798f91d7e0852b95840adfb7b33d1b0cc692a6e8"
        },
        "date": 1675387220540,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkPimoRun",
            "value": 36695,
            "unit": "ns/op\t   16426 B/op\t     168 allocs/op",
            "extra": "319232 times\n2 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge",
            "value": 2564718,
            "unit": "ns/op\t  681681 B/op\t    5892 allocs/op",
            "extra": "4322 times\n2 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "89643755+giraud10@users.noreply.github.com",
            "name": "giraud10",
            "username": "giraud10"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "1e299680046ab392530cf09658901a6c2b4bb064",
          "message": "feat: set seed from command line argument (#191)\n\n* test: add venom test\r\n\r\n* feat: add seed from command line argument\r\n\r\n* fix: goimport linter\r\n\r\n* fix: markdown formatting\r\n\r\n* fix: last LF character\r\n\r\n---------\r\n\r\nCo-authored-by: Marie Giraud <marie.giraud01-ext@pole-emploi.fr>\r\nCo-authored-by: Adrien Aury <44274230+adrienaury@users.noreply.github.com>",
          "timestamp": "2023-02-03T02:33:39+01:00",
          "tree_id": "3145bc406722d703e5c5961e50663e13675ce2a0",
          "url": "https://github.com/CGI-FR/PIMO/commit/1e299680046ab392530cf09658901a6c2b4bb064"
        },
        "date": 1675388429012,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkPimoRun",
            "value": 30171,
            "unit": "ns/op\t   16450 B/op\t     168 allocs/op",
            "extra": "386647 times\n2 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge",
            "value": 2042977,
            "unit": "ns/op\t  681790 B/op\t    5891 allocs/op",
            "extra": "5176 times\n2 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "44274230+adrienaury@users.noreply.github.com",
            "name": "Adrien Aury",
            "username": "adrienaury"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "f7a32b80d7b7e1bfe03d3390ec6524337d8fc0ab",
          "message": "fix(play): regression with s flag (#200)\n\n* fix(play): regression with s flag\r\n\r\n* test(play): add venom test",
          "timestamp": "2023-02-06T16:41:35+01:00",
          "tree_id": "fbd665cf32943113a75d710f1e24f538d6543eef",
          "url": "https://github.com/CGI-FR/PIMO/commit/f7a32b80d7b7e1bfe03d3390ec6524337d8fc0ab"
        },
        "date": 1675698506856,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkPimoRun",
            "value": 29963,
            "unit": "ns/op\t   16471 B/op\t     168 allocs/op",
            "extra": "375907 times\n2 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge",
            "value": 2043140,
            "unit": "ns/op\t  681809 B/op\t    5891 allocs/op",
            "extra": "5190 times\n2 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "youen.peron@cgi.com",
            "name": "Youen Péron",
            "username": "youen"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "b8aefc9b94a97662b65597b6940a1682f8703433",
          "message": "Merge pull request #199 from CGI-FR/fix-apply-cache-whole-item\n\nfix: cache should apply to whole selector block",
          "timestamp": "2023-02-07T11:59:21+01:00",
          "tree_id": "27f90c9b9d66bb5ae821cf58d3125596e35eb327",
          "url": "https://github.com/CGI-FR/PIMO/commit/b8aefc9b94a97662b65597b6940a1682f8703433"
        },
        "date": 1675768048782,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkPimoRun",
            "value": 36613,
            "unit": "ns/op\t   16440 B/op\t     168 allocs/op",
            "extra": "313122 times\n2 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge",
            "value": 2554992,
            "unit": "ns/op\t  681459 B/op\t    5891 allocs/op",
            "extra": "4551 times\n2 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "youen.peron@cgi.com",
            "name": "Youen Péron",
            "username": "youen"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "2d5df0be058082c54658309ab8ca40e453cd2d7b",
          "message": "Merge pull request #197 from CGI-FR/196-proposal-add-a-command-to-generate-json-dump-file-with-execution-stats\n\nfeat(stats): adds a command to generate a stat file",
          "timestamp": "2023-02-07T16:11:28+01:00",
          "tree_id": "c5db0c114cc206322b4f2b848819e024c3a86efe",
          "url": "https://github.com/CGI-FR/PIMO/commit/2d5df0be058082c54658309ab8ca40e453cd2d7b"
        },
        "date": 1675783113900,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkPimoRun",
            "value": 31060,
            "unit": "ns/op\t   16480 B/op\t     168 allocs/op",
            "extra": "371839 times\n2 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge",
            "value": 2161704,
            "unit": "ns/op\t  681812 B/op\t    5891 allocs/op",
            "extra": "5181 times\n2 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "44274230+adrienaury@users.noreply.github.com",
            "name": "Adrien Aury",
            "username": "adrienaury"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "ab990b4b2505c3d5fa723a1a1f64b42244f9b818",
          "message": "docs: update changelog",
          "timestamp": "2023-02-07T16:58:59+01:00",
          "tree_id": "ec3e586b918ab527a81b49367e879eee3247cef0",
          "url": "https://github.com/CGI-FR/PIMO/commit/ab990b4b2505c3d5fa723a1a1f64b42244f9b818"
        },
        "date": 1675785947708,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkPimoRun",
            "value": 29965,
            "unit": "ns/op\t   16445 B/op\t     168 allocs/op",
            "extra": "389360 times\n2 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge",
            "value": 2024375,
            "unit": "ns/op\t  681670 B/op\t    5891 allocs/op",
            "extra": "5449 times\n2 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "youen.peron@cgi.com",
            "name": "Youen Péron",
            "username": "youen"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "9c4c8ea50d348aa3b925cac38a66b214569c3338",
          "message": "feat(stats): add environment variables to controls URL and template (#202)\n\n* feat(stats): add environment variables to controls URL and template",
          "timestamp": "2023-02-08T16:47:19+01:00",
          "tree_id": "095760b8368e14ce8e739da6013bb24999932603",
          "url": "https://github.com/CGI-FR/PIMO/commit/9c4c8ea50d348aa3b925cac38a66b214569c3338"
        },
        "date": 1675871675182,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkPimoRun",
            "value": 30908,
            "unit": "ns/op\t   16488 B/op\t     168 allocs/op",
            "extra": "367722 times\n2 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge",
            "value": 2168129,
            "unit": "ns/op\t  681415 B/op\t    5892 allocs/op",
            "extra": "4831 times\n2 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "19cf7c9cf2da2c884187850785eb9e282498f372",
          "message": "chore(deps): bump github.com/labstack/echo/v4 from 4.9.1 to 4.10.2 (#205)\n\nBumps [github.com/labstack/echo/v4](https://github.com/labstack/echo) from 4.9.1 to 4.10.2.\r\n- [Release notes](https://github.com/labstack/echo/releases)\r\n- [Changelog](https://github.com/labstack/echo/blob/master/CHANGELOG.md)\r\n- [Commits](https://github.com/labstack/echo/compare/v4.9.1...v4.10.2)\r\n\r\n---\r\nupdated-dependencies:\r\n- dependency-name: github.com/labstack/echo/v4\r\n  dependency-type: direct:production\r\n  update-type: version-update:semver-minor\r\n...\r\n\r\nSigned-off-by: dependabot[bot] <support@github.com>\r\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2023-03-06T17:29:28+01:00",
          "tree_id": "8a83a89e252e8dabbe0cc2a4bf80d99c9193e600",
          "url": "https://github.com/CGI-FR/PIMO/commit/19cf7c9cf2da2c884187850785eb9e282498f372"
        },
        "date": 1678120600642,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkPimoRun",
            "value": 31593,
            "unit": "ns/op\t   16487 B/op\t     168 allocs/op",
            "extra": "368478 times\n2 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge",
            "value": 2178050,
            "unit": "ns/op\t  681838 B/op\t    5892 allocs/op",
            "extra": "5085 times\n2 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "ec45098370cc1ac3f4d1262d56feef2be14e3ad1",
          "message": "chore(deps): bump github.com/rs/zerolog from 1.28.0 to 1.29.0 (#198)\n\nBumps [github.com/rs/zerolog](https://github.com/rs/zerolog) from 1.28.0 to 1.29.0.\r\n- [Release notes](https://github.com/rs/zerolog/releases)\r\n- [Commits](https://github.com/rs/zerolog/compare/v1.28.0...v1.29.0)\r\n\r\n---\r\nupdated-dependencies:\r\n- dependency-name: github.com/rs/zerolog\r\n  dependency-type: direct:production\r\n  update-type: version-update:semver-minor\r\n...\r\n\r\nSigned-off-by: dependabot[bot] <support@github.com>\r\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2023-03-06T17:37:40+01:00",
          "tree_id": "a57a9ba6c3fa0aa4ae3f2444752879d20e03423a",
          "url": "https://github.com/CGI-FR/PIMO/commit/ec45098370cc1ac3f4d1262d56feef2be14e3ad1"
        },
        "date": 1678121082115,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkPimoRun",
            "value": 30219,
            "unit": "ns/op\t   16472 B/op\t     168 allocs/op",
            "extra": "375766 times\n2 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge",
            "value": 2060142,
            "unit": "ns/op\t  681749 B/op\t    5891 allocs/op",
            "extra": "5204 times\n2 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "a2e2c8d82b1ae67b34456d198eaf2a1e9fbf8a67",
          "message": "chore(deps): bump github.com/goccy/go-yaml from 1.9.6 to 1.10.0 (#206)\n\nBumps [github.com/goccy/go-yaml](https://github.com/goccy/go-yaml) from 1.9.6 to 1.10.0.\r\n- [Release notes](https://github.com/goccy/go-yaml/releases)\r\n- [Changelog](https://github.com/goccy/go-yaml/blob/master/CHANGELOG.md)\r\n- [Commits](https://github.com/goccy/go-yaml/compare/v1.9.6...v1.10.0)\r\n\r\n---\r\nupdated-dependencies:\r\n- dependency-name: github.com/goccy/go-yaml\r\n  dependency-type: direct:production\r\n  update-type: version-update:semver-minor\r\n...\r\n\r\nSigned-off-by: dependabot[bot] <support@github.com>\r\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2023-03-06T18:10:02+01:00",
          "tree_id": "87e926fbc0b6e3627a04c62404193c03d2c7f09e",
          "url": "https://github.com/CGI-FR/PIMO/commit/a2e2c8d82b1ae67b34456d198eaf2a1e9fbf8a67"
        },
        "date": 1678123031891,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkPimoRun",
            "value": 31048,
            "unit": "ns/op\t   16469 B/op\t     168 allocs/op",
            "extra": "376837 times\n2 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge",
            "value": 2070108,
            "unit": "ns/op\t  681746 B/op\t    5891 allocs/op",
            "extra": "5236 times\n2 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "f9202d34c5f7d314d3bb15744ad07d64d46de0b2",
          "message": "chore(deps): bump golang.org/x/text from 0.4.0 to 0.8.0 (#207)\n\nBumps [golang.org/x/text](https://github.com/golang/text) from 0.4.0 to 0.8.0.\r\n- [Release notes](https://github.com/golang/text/releases)\r\n- [Commits](https://github.com/golang/text/compare/v0.4.0...v0.8.0)\r\n\r\n---\r\nupdated-dependencies:\r\n- dependency-name: golang.org/x/text\r\n  dependency-type: direct:production\r\n  update-type: version-update:semver-minor\r\n...\r\n\r\nSigned-off-by: dependabot[bot] <support@github.com>\r\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2023-03-06T18:32:38+01:00",
          "tree_id": "8ec2f4c5ef2971586c933a4aa2bbae867b6bfcd8",
          "url": "https://github.com/CGI-FR/PIMO/commit/f9202d34c5f7d314d3bb15744ad07d64d46de0b2"
        },
        "date": 1678124379932,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkPimoRun",
            "value": 30751,
            "unit": "ns/op\t   16465 B/op\t     168 allocs/op",
            "extra": "379014 times\n2 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge",
            "value": 2048647,
            "unit": "ns/op\t  681816 B/op\t    5892 allocs/op",
            "extra": "5101 times\n2 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "fba5ef8c57e411ff51e6fd18daee85982449002e",
          "message": "chore(deps): bump json5 from 1.0.1 to 1.0.2 in /web/play (#208)\n\nBumps [json5](https://github.com/json5/json5) from 1.0.1 to 1.0.2.\r\n- [Release notes](https://github.com/json5/json5/releases)\r\n- [Changelog](https://github.com/json5/json5/blob/main/CHANGELOG.md)\r\n- [Commits](https://github.com/json5/json5/compare/v1.0.1...v1.0.2)\r\n\r\n---\r\nupdated-dependencies:\r\n- dependency-name: json5\r\n  dependency-type: indirect\r\n...\r\n\r\nSigned-off-by: dependabot[bot] <support@github.com>\r\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2023-03-06T20:18:13+01:00",
          "tree_id": "c0b91d65a68a27be4a0eae8d07e9d4ec7a0e2d81",
          "url": "https://github.com/CGI-FR/PIMO/commit/fba5ef8c57e411ff51e6fd18daee85982449002e"
        },
        "date": 1678130827090,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkPimoRun",
            "value": 46590,
            "unit": "ns/op\t   16423 B/op\t     168 allocs/op",
            "extra": "256218 times\n2 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge",
            "value": 2860449,
            "unit": "ns/op\t  681828 B/op\t    5891 allocs/op",
            "extra": "3976 times\n2 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "fb8b92e0f253a9adb246be81d9e94ef99ac5c422",
          "message": "chore(deps): bump @braintree/sanitize-url in /web/play (#209)\n\nBumps [@braintree/sanitize-url](https://github.com/braintree/sanitize-url) from 6.0.0 to 6.0.2.\r\n- [Release notes](https://github.com/braintree/sanitize-url/releases)\r\n- [Changelog](https://github.com/braintree/sanitize-url/blob/main/CHANGELOG.md)\r\n- [Commits](https://github.com/braintree/sanitize-url/compare/v6.0.0...v6.0.2)\r\n\r\n---\r\nupdated-dependencies:\r\n- dependency-name: \"@braintree/sanitize-url\"\r\n  dependency-type: indirect\r\n...\r\n\r\nSigned-off-by: dependabot[bot] <support@github.com>\r\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2023-03-06T20:28:05+01:00",
          "tree_id": "6b3f8f94a38665b80de5e93dc99dbbb991921aad",
          "url": "https://github.com/CGI-FR/PIMO/commit/fb8b92e0f253a9adb246be81d9e94ef99ac5c422"
        },
        "date": 1678131305872,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkPimoRun",
            "value": 30226,
            "unit": "ns/op\t   16455 B/op\t     168 allocs/op",
            "extra": "383983 times\n2 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge",
            "value": 2039992,
            "unit": "ns/op\t  681845 B/op\t    5891 allocs/op",
            "extra": "5079 times\n2 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "a86b01a620eb5eea2f5a2a8e986b31fff9aaee96",
          "message": "chore(deps): bump github.com/stretchr/testify from 1.8.1 to 1.8.2 (#210)\n\nBumps [github.com/stretchr/testify](https://github.com/stretchr/testify) from 1.8.1 to 1.8.2.\r\n- [Release notes](https://github.com/stretchr/testify/releases)\r\n- [Commits](https://github.com/stretchr/testify/compare/v1.8.1...v1.8.2)\r\n\r\n---\r\nupdated-dependencies:\r\n- dependency-name: github.com/stretchr/testify\r\n  dependency-type: direct:production\r\n  update-type: version-update:semver-patch\r\n...\r\n\r\nSigned-off-by: dependabot[bot] <support@github.com>\r\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2023-03-07T08:54:12+01:00",
          "tree_id": "cf85b6c890eec87ec8d68f138809dff774a30727",
          "url": "https://github.com/CGI-FR/PIMO/commit/a86b01a620eb5eea2f5a2a8e986b31fff9aaee96"
        },
        "date": 1678176087555,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkPimoRun",
            "value": 31473,
            "unit": "ns/op\t   16488 B/op\t     168 allocs/op",
            "extra": "367944 times\n2 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge",
            "value": 2173583,
            "unit": "ns/op\t  681913 B/op\t    5892 allocs/op",
            "extra": "4938 times\n2 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "e92a31629eb3a7a4b64ea4602aee2536447841aa",
          "message": "chore(deps-dev): bump webpack from 5.73.0 to 5.76.0 in /web/play (#211)\n\nBumps [webpack](https://github.com/webpack/webpack) from 5.73.0 to 5.76.0.\r\n- [Release notes](https://github.com/webpack/webpack/releases)\r\n- [Commits](https://github.com/webpack/webpack/compare/v5.73.0...v5.76.0)\r\n\r\n---\r\nupdated-dependencies:\r\n- dependency-name: webpack\r\n  dependency-type: direct:development\r\n...\r\n\r\nSigned-off-by: dependabot[bot] <support@github.com>\r\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2023-03-15T12:03:59+01:00",
          "tree_id": "679df293b1847e7b68dedb559a746ec122c1c3f9",
          "url": "https://github.com/CGI-FR/PIMO/commit/e92a31629eb3a7a4b64ea4602aee2536447841aa"
        },
        "date": 1678878783034,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkPimoRun",
            "value": 45762,
            "unit": "ns/op\t   16434 B/op\t     168 allocs/op",
            "extra": "252494 times\n2 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge",
            "value": 2826592,
            "unit": "ns/op\t  681795 B/op\t    5891 allocs/op",
            "extra": "4040 times\n2 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "44274230+adrienaury@users.noreply.github.com",
            "name": "Adrien Aury",
            "username": "adrienaury"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "4d9382e5ef7b6685b91144ff40f9ebea18f3336b",
          "message": "chore: upgrave devcontainer and go 1.20 (#212)",
          "timestamp": "2023-03-15T16:57:31+01:00",
          "tree_id": "b5173f7036d7c7bd687519bd646c1aad79c6313e",
          "url": "https://github.com/CGI-FR/PIMO/commit/4d9382e5ef7b6685b91144ff40f9ebea18f3336b"
        },
        "date": 1678896428644,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkPimoRun",
            "value": 46526,
            "unit": "ns/op\t   16458 B/op\t     168 allocs/op",
            "extra": "244246 times\n2 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge",
            "value": 2924947,
            "unit": "ns/op\t  681453 B/op\t    5892 allocs/op",
            "extra": "3921 times\n2 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "38d92c538d39efa72712752130b88e1e98a180a7",
          "message": "chore(deps): bump github.com/mattn/go-isatty from 0.0.17 to 0.0.18 (#215)\n\nBumps [github.com/mattn/go-isatty](https://github.com/mattn/go-isatty) from 0.0.17 to 0.0.18.\r\n- [Release notes](https://github.com/mattn/go-isatty/releases)\r\n- [Commits](https://github.com/mattn/go-isatty/compare/v0.0.17...v0.0.18)\r\n\r\n---\r\nupdated-dependencies:\r\n- dependency-name: github.com/mattn/go-isatty\r\n  dependency-type: direct:production\r\n  update-type: version-update:semver-patch\r\n...\r\n\r\nSigned-off-by: dependabot[bot] <support@github.com>\r\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2023-03-23T07:26:24+01:00",
          "tree_id": "e5f538dbad3ef12a406f8bb52d9e02b506c1b0bb",
          "url": "https://github.com/CGI-FR/PIMO/commit/38d92c538d39efa72712752130b88e1e98a180a7"
        },
        "date": 1679553224730,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkPimoRun",
            "value": 29786,
            "unit": "ns/op\t   16447 B/op\t     168 allocs/op",
            "extra": "388153 times\n2 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge",
            "value": 2079191,
            "unit": "ns/op\t  681970 B/op\t    5892 allocs/op",
            "extra": "5029 times\n2 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "29a48b474aad952667df5c54587b44b90fda78cb",
          "message": "chore(deps): bump github.com/goccy/go-yaml from 1.10.0 to 1.10.1 (#216)\n\nBumps [github.com/goccy/go-yaml](https://github.com/goccy/go-yaml) from 1.10.0 to 1.10.1.\r\n- [Release notes](https://github.com/goccy/go-yaml/releases)\r\n- [Changelog](https://github.com/goccy/go-yaml/blob/master/CHANGELOG.md)\r\n- [Commits](https://github.com/goccy/go-yaml/compare/v1.10.0...v1.10.1)\r\n\r\n---\r\nupdated-dependencies:\r\n- dependency-name: github.com/goccy/go-yaml\r\n  dependency-type: direct:production\r\n  update-type: version-update:semver-patch\r\n...\r\n\r\nSigned-off-by: dependabot[bot] <support@github.com>\r\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2023-03-29T08:11:23+02:00",
          "tree_id": "b4cd7e419fe5e77d292b0727bb68ef5e0f4a6802",
          "url": "https://github.com/CGI-FR/PIMO/commit/29a48b474aad952667df5c54587b44b90fda78cb"
        },
        "date": 1680070876685,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkPimoRun",
            "value": 48343,
            "unit": "ns/op\t   16485 B/op\t     168 allocs/op",
            "extra": "235930 times\n2 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge",
            "value": 3023678,
            "unit": "ns/op\t  681646 B/op\t    5893 allocs/op",
            "extra": "3548 times\n2 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "1fbbc2a535433ea0be032663819f099e011cac4f",
          "message": "chore(deps): bump github.com/goccy/go-yaml from 1.10.1 to 1.11.0 (#217)\n\nBumps [github.com/goccy/go-yaml](https://github.com/goccy/go-yaml) from 1.10.1 to 1.11.0.\r\n- [Release notes](https://github.com/goccy/go-yaml/releases)\r\n- [Changelog](https://github.com/goccy/go-yaml/blob/master/CHANGELOG.md)\r\n- [Commits](https://github.com/goccy/go-yaml/compare/v1.10.1...v1.11.0)\r\n\r\n---\r\nupdated-dependencies:\r\n- dependency-name: github.com/goccy/go-yaml\r\n  dependency-type: direct:production\r\n  update-type: version-update:semver-minor\r\n...\r\n\r\nSigned-off-by: dependabot[bot] <support@github.com>\r\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2023-04-03T10:46:44+02:00",
          "tree_id": "19b6d62febf4e174a507fd257b48ce4cf66c739f",
          "url": "https://github.com/CGI-FR/PIMO/commit/1fbbc2a535433ea0be032663819f099e011cac4f"
        },
        "date": 1680512084110,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkPimoRun",
            "value": 31427,
            "unit": "ns/op\t   16509 B/op\t     168 allocs/op",
            "extra": "358154 times\n2 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge",
            "value": 2230136,
            "unit": "ns/op\t  681477 B/op\t    5892 allocs/op",
            "extra": "4834 times\n2 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "280fefc0e9871bd17ee40ffdbd0b945210fffdbe",
          "message": "chore(deps): bump github.com/spf13/cobra from 1.6.1 to 1.7.0 (#218)\n\nBumps [github.com/spf13/cobra](https://github.com/spf13/cobra) from 1.6.1 to 1.7.0.\r\n- [Release notes](https://github.com/spf13/cobra/releases)\r\n- [Commits](https://github.com/spf13/cobra/compare/v1.6.1...v1.7.0)\r\n\r\n---\r\nupdated-dependencies:\r\n- dependency-name: github.com/spf13/cobra\r\n  dependency-type: direct:production\r\n  update-type: version-update:semver-minor\r\n...\r\n\r\nSigned-off-by: dependabot[bot] <support@github.com>\r\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2023-04-05T11:59:15+02:00",
          "tree_id": "cce1026cb40ff06cb732adc7ffa300d9f709099b",
          "url": "https://github.com/CGI-FR/PIMO/commit/280fefc0e9871bd17ee40ffdbd0b945210fffdbe"
        },
        "date": 1680689212812,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkPimoRun",
            "value": 30828,
            "unit": "ns/op\t   16495 B/op\t     168 allocs/op",
            "extra": "364716 times\n2 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge",
            "value": 2190816,
            "unit": "ns/op\t  681938 B/op\t    5893 allocs/op",
            "extra": "5084 times\n2 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "489384ecf6e62d1c1a40b825ad271cc3eb349fc1",
          "message": "chore(deps): bump golang.org/x/text from 0.8.0 to 0.9.0 (#219)\n\nBumps [golang.org/x/text](https://github.com/golang/text) from 0.8.0 to 0.9.0.\r\n- [Release notes](https://github.com/golang/text/releases)\r\n- [Commits](https://github.com/golang/text/compare/v0.8.0...v0.9.0)\r\n\r\n---\r\nupdated-dependencies:\r\n- dependency-name: golang.org/x/text\r\n  dependency-type: direct:production\r\n  update-type: version-update:semver-minor\r\n...\r\n\r\nSigned-off-by: dependabot[bot] <support@github.com>\r\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2023-04-07T12:00:26+02:00",
          "tree_id": "7748d2fa059c05abd2a27016f6d40fc367817003",
          "url": "https://github.com/CGI-FR/PIMO/commit/489384ecf6e62d1c1a40b825ad271cc3eb349fc1"
        },
        "date": 1680862072029,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkPimoRun",
            "value": 31071,
            "unit": "ns/op\t   16487 B/op\t     168 allocs/op",
            "extra": "368239 times\n2 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge",
            "value": 2195667,
            "unit": "ns/op\t  682030 B/op\t    5893 allocs/op",
            "extra": "5042 times\n2 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "296296af698a6802347e4d27f99e1654292534c9",
          "message": "chore(deps): bump github.com/rs/zerolog from 1.29.0 to 1.29.1 (#221)\n\nBumps [github.com/rs/zerolog](https://github.com/rs/zerolog) from 1.29.0 to 1.29.1.\r\n- [Release notes](https://github.com/rs/zerolog/releases)\r\n- [Commits](https://github.com/rs/zerolog/compare/v1.29.0...v1.29.1)\r\n\r\n---\r\nupdated-dependencies:\r\n- dependency-name: github.com/rs/zerolog\r\n  dependency-type: direct:production\r\n  update-type: version-update:semver-patch\r\n...\r\n\r\nSigned-off-by: dependabot[bot] <support@github.com>\r\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2023-04-14T16:13:35+02:00",
          "tree_id": "03dcc852d8892e39fc97814c736b73f28a2f7bd2",
          "url": "https://github.com/CGI-FR/PIMO/commit/296296af698a6802347e4d27f99e1654292534c9"
        },
        "date": 1681482148638,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkPimoRun",
            "value": 36996,
            "unit": "ns/op\t   16457 B/op\t     168 allocs/op",
            "extra": "306104 times\n2 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge",
            "value": 2620863,
            "unit": "ns/op\t  681776 B/op\t    5892 allocs/op",
            "extra": "4274 times\n2 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "d4b74716f5f2f79cc785f37b3ed58a38bf5f901a",
          "message": "chore(deps): bump github.com/spf13/cast from 1.5.0 to 1.5.1 (#224)\n\nBumps [github.com/spf13/cast](https://github.com/spf13/cast) from 1.5.0 to 1.5.1.\r\n- [Release notes](https://github.com/spf13/cast/releases)\r\n- [Commits](https://github.com/spf13/cast/compare/v1.5.0...v1.5.1)\r\n\r\n---\r\nupdated-dependencies:\r\n- dependency-name: github.com/spf13/cast\r\n  dependency-type: direct:production\r\n  update-type: version-update:semver-patch\r\n...\r\n\r\nSigned-off-by: dependabot[bot] <support@github.com>\r\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2023-05-16T09:06:20+02:00",
          "tree_id": "09c7831be6e78e3654eeef91a28b7f85521ad3c8",
          "url": "https://github.com/CGI-FR/PIMO/commit/d4b74716f5f2f79cc785f37b3ed58a38bf5f901a"
        },
        "date": 1684221272705,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkPimoRun",
            "value": 31224,
            "unit": "ns/op\t   16502 B/op\t     168 allocs/op",
            "extra": "361362 times\n2 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge",
            "value": 2231000,
            "unit": "ns/op\t  681563 B/op\t    5893 allocs/op",
            "extra": "4684 times\n2 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "youen.peron@cgi.com",
            "name": "Youen Péron",
            "username": "youen"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "c78eef30a78a17f65d7cafff60f030db8bb08f2d",
          "message": "refactor: remove duplicate code seed from clock (#228)\n\n* refactor: remove duplicate code seef from clock\r\n\r\n* fix: allow -1 value for --seed flag\r\n\r\n* fix(seeder): use global seed and local\r\n\r\n* refactor(seed): SetSeed attach to the configuration Definition struct\r\n\r\n* chore(neon): add wasmpathdeclaration",
          "timestamp": "2023-06-05T14:30:13+02:00",
          "tree_id": "26f6b9a777f72d1e2eb57060096911b4f2e4e5ea",
          "url": "https://github.com/CGI-FR/PIMO/commit/c78eef30a78a17f65d7cafff60f030db8bb08f2d"
        },
        "date": 1685968688877,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkPimoRun",
            "value": 31056,
            "unit": "ns/op\t   16509 B/op\t     168 allocs/op",
            "extra": "358320 times\n2 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge",
            "value": 2214930,
            "unit": "ns/op\t  681895 B/op\t    5892 allocs/op",
            "extra": "5067 times\n2 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "44274230+adrienaury@users.noreply.github.com",
            "name": "Adrien Aury",
            "username": "adrienaury"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "2163ea066182f5164ad7d8c3200a6d69177a6538",
          "message": "docs: add \"Try it in PIMO Play\" buttons (#230)\n\n* docs: one button on regex\r\n\r\n* docs: button for constant\r\n\r\n* docs: add buttons\r\n\r\n* docs: add buttons\r\n\r\n* docs: new buttons!",
          "timestamp": "2023-06-06T22:43:13+02:00",
          "tree_id": "9bb54a6e9e5bde4c78eace5aae053341e888e5e0",
          "url": "https://github.com/CGI-FR/PIMO/commit/2163ea066182f5164ad7d8c3200a6d69177a6538"
        },
        "date": 1686084644627,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkPimoRun",
            "value": 30673,
            "unit": "ns/op\t   16488 B/op\t     168 allocs/op",
            "extra": "367944 times\n2 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge",
            "value": 2289964,
            "unit": "ns/op\t  681474 B/op\t    5892 allocs/op",
            "extra": "4826 times\n2 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "youen.peron@cgi.com",
            "name": "Youen Péron",
            "username": "youen"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "27f816cd9d937644afc1ae8d97fc0972e0ed2459",
          "message": "feat: pimo as webassembly (#227)\n\n* feat: pimo as webassembly\r\n\r\n* chore: fix wasm build path conflict\r\n\r\n* fix: for security encode sandbox in fragment url component\r\n\r\n* chore(neon): add wasmpathdeclaration\r\n\r\n* refactor(wasm): expose pimo object with play function\r\n\r\n* refactor(wasm): use select to block main goroutine\r\n\r\n* feat(play): add flow as wasm js lib\r\n\r\n* fix(play): display pimo error detailed\r\n\r\n* fix(play): set envionment variable for FF1 mask\r\n\r\n* feat(play): embeded version without wasm\r\n\r\n* chore(play): wasm webpack\r\n\r\n* chore: publish pimo play on release\r\n\r\n* feat(play): adjust debounce timeout for wasm\r\n\r\n* fix: remove PIMO_PLAY_GIT_URL properties\r\n\r\n---------\r\n\r\nCo-authored-by: Adrien Aury <44274230+adrienaury@users.noreply.github.com>",
          "timestamp": "2023-06-07T05:40:37+02:00",
          "tree_id": "7f2935de16d65ee55b2c31ecb0d155a0e079c5c2",
          "url": "https://github.com/CGI-FR/PIMO/commit/27f816cd9d937644afc1ae8d97fc0972e0ed2459"
        },
        "date": 1686109904509,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkPimoRun",
            "value": 30182,
            "unit": "ns/op\t   16476 B/op\t     168 allocs/op",
            "extra": "373780 times\n2 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge",
            "value": 2105207,
            "unit": "ns/op\t  682007 B/op\t    5893 allocs/op",
            "extra": "5163 times\n2 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "44274230+adrienaury@users.noreply.github.com",
            "name": "Adrien Aury",
            "username": "adrienaury"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "ced3cf0927013e7a1562f05d7741caa6d916bacd",
          "message": "docs: add missing buttons",
          "timestamp": "2023-06-07T09:34:12+02:00",
          "tree_id": "f3ed1b6fbacd476a21300d230616d06f2c47dae7",
          "url": "https://github.com/CGI-FR/PIMO/commit/ced3cf0927013e7a1562f05d7741caa6d916bacd"
        },
        "date": 1686124079167,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkPimoRun",
            "value": 36093,
            "unit": "ns/op\t   16450 B/op\t     168 allocs/op",
            "extra": "308961 times\n2 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge",
            "value": 2635324,
            "unit": "ns/op\t  681677 B/op\t    5892 allocs/op",
            "extra": "4344 times\n2 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "44274230+adrienaury@users.noreply.github.com",
            "name": "Adrien Aury",
            "username": "adrienaury"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "c39f410d023edabadadd612d0b0df8183654269b",
          "message": "feat: choiceInCsv (#233)\n\n* feat(choiceInCsv): implement mask\r\n\r\n* feat(choiceInCsv): update json schema\r\n\r\n* feat(choiceInCsv): separator\r\n\r\n* feat(choiceInUri): lint\r\n\r\n* feat(choiceInUri): add parameters\r\n\r\n* feat(choiceInUri): hashInCsv\r\n\r\n* feat(choiceInCsv): update jsonschema\r\n\r\n* feat(choiceInCsv): add hashInCsv\r\n\r\n* feat(choiceInCsv): add venom tests\r\n\r\n* feat(choiceInCsv): add venom tests\r\n\r\n* feat(choiceInCsv): add venom tests\r\n\r\n* feat(choiceInCsv): add venom tests\r\n\r\n* docs(choiceInCsv): complete readme and changelog\r\n\r\n* fix: comment",
          "timestamp": "2023-06-12T15:06:43+02:00",
          "tree_id": "b47218aa975f0815c01d31926df41c23ea373765",
          "url": "https://github.com/CGI-FR/PIMO/commit/c39f410d023edabadadd612d0b0df8183654269b"
        },
        "date": 1686576075105,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkPimoRun",
            "value": 45640,
            "unit": "ns/op\t   16448 B/op\t     168 allocs/op",
            "extra": "247682 times\n2 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge",
            "value": 2902528,
            "unit": "ns/op\t  681542 B/op\t    5893 allocs/op",
            "extra": "3796 times\n2 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "98ce5018a0c970395fbf3b536d97ecaf8bf880fa",
          "message": "chore(deps): bump github.com/mattn/go-isatty from 0.0.18 to 0.0.19 (#226)\n\nBumps [github.com/mattn/go-isatty](https://github.com/mattn/go-isatty) from 0.0.18 to 0.0.19.\r\n- [Commits](https://github.com/mattn/go-isatty/compare/v0.0.18...v0.0.19)\r\n\r\n---\r\nupdated-dependencies:\r\n- dependency-name: github.com/mattn/go-isatty\r\n  dependency-type: direct:production\r\n  update-type: version-update:semver-patch\r\n...\r\n\r\nSigned-off-by: dependabot[bot] <support@github.com>\r\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2023-06-12T15:35:31+02:00",
          "tree_id": "c547a0e0ba1ad42b8b6dcaab061c2622c4779c60",
          "url": "https://github.com/CGI-FR/PIMO/commit/98ce5018a0c970395fbf3b536d97ecaf8bf880fa"
        },
        "date": 1686577833598,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkPimoRun",
            "value": 45668,
            "unit": "ns/op\t   16437 B/op\t     168 allocs/op",
            "extra": "251248 times\n2 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge",
            "value": 2865430,
            "unit": "ns/op\t  681447 B/op\t    5893 allocs/op",
            "extra": "3867 times\n2 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "f7ed24f84808f7edb9a2bc37b78e9cefba97eac7",
          "message": "chore(deps): bump github.com/stretchr/testify from 1.8.2 to 1.8.4 (#229)\n\nBumps [github.com/stretchr/testify](https://github.com/stretchr/testify) from 1.8.2 to 1.8.4.\r\n- [Release notes](https://github.com/stretchr/testify/releases)\r\n- [Commits](https://github.com/stretchr/testify/compare/v1.8.2...v1.8.4)\r\n\r\n---\r\nupdated-dependencies:\r\n- dependency-name: github.com/stretchr/testify\r\n  dependency-type: direct:production\r\n  update-type: version-update:semver-patch\r\n...\r\n\r\nSigned-off-by: dependabot[bot] <support@github.com>\r\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2023-06-12T15:50:38+02:00",
          "tree_id": "674e52562b0f7fa9e8b34e6685f8ed09cdc12cc7",
          "url": "https://github.com/CGI-FR/PIMO/commit/f7ed24f84808f7edb9a2bc37b78e9cefba97eac7"
        },
        "date": 1686578524411,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkPimoRun",
            "value": 30372,
            "unit": "ns/op\t   16462 B/op\t     168 allocs/op",
            "extra": "380650 times\n2 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge",
            "value": 2127680,
            "unit": "ns/op\t  681943 B/op\t    5893 allocs/op",
            "extra": "5108 times\n2 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "44274230+adrienaury@users.noreply.github.com",
            "name": "Adrien Aury",
            "username": "adrienaury"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "0dc99484bf32b6350a826ad3ce20487a1989e3f4",
          "message": "docs: fix play examples",
          "timestamp": "2023-06-12T16:23:13+02:00",
          "tree_id": "d76ce435c76fc99510fd2b0876a8de8f1edd8edb",
          "url": "https://github.com/CGI-FR/PIMO/commit/0dc99484bf32b6350a826ad3ce20487a1989e3f4"
        },
        "date": 1686580652757,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkPimoRun",
            "value": 44252,
            "unit": "ns/op\t   16426 B/op\t     168 allocs/op",
            "extra": "255217 times\n2 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge",
            "value": 2702526,
            "unit": "ns/op\t  681808 B/op\t    5893 allocs/op",
            "extra": "4293 times\n2 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "85232a340392307040b2d6ca2bc3e6b8e568b208",
          "message": "chore(deps): bump golang.org/x/text from 0.9.0 to 0.10.0 (#234)\n\nBumps [golang.org/x/text](https://github.com/golang/text) from 0.9.0 to 0.10.0.\r\n- [Release notes](https://github.com/golang/text/releases)\r\n- [Commits](https://github.com/golang/text/compare/v0.9.0...v0.10.0)\r\n\r\n---\r\nupdated-dependencies:\r\n- dependency-name: golang.org/x/text\r\n  dependency-type: direct:production\r\n  update-type: version-update:semver-minor\r\n...\r\n\r\nSigned-off-by: dependabot[bot] <support@github.com>\r\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2023-06-13T08:51:32+02:00",
          "tree_id": "370ccffa320c5d1a19860d8a1f381bd16e11cbaa",
          "url": "https://github.com/CGI-FR/PIMO/commit/85232a340392307040b2d6ca2bc3e6b8e568b208"
        },
        "date": 1686639841427,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkPimoRun",
            "value": 31625,
            "unit": "ns/op\t   16501 B/op\t     168 allocs/op",
            "extra": "361663 times\n2 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge",
            "value": 2235150,
            "unit": "ns/op\t  681449 B/op\t    5892 allocs/op",
            "extra": "4839 times\n2 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "44274230+adrienaury@users.noreply.github.com",
            "name": "Adrien Aury",
            "username": "adrienaury"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "5fb95bfd4b1cd141da6d54b94a698a931d8a850e",
          "message": "fix: local seed consistency between fields (#235)\n\n* fix: local seed consistency between fields\r\n\r\n* test: local seed consistency between fields",
          "timestamp": "2023-06-14T18:25:30+02:00",
          "tree_id": "3ea08488f3b050d55080fe2611d4aed25d2da9f0",
          "url": "https://github.com/CGI-FR/PIMO/commit/5fb95bfd4b1cd141da6d54b94a698a931d8a850e"
        },
        "date": 1686760847125,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkPimoRun",
            "value": 45907,
            "unit": "ns/op\t   16426 B/op\t     168 allocs/op",
            "extra": "254991 times\n2 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge",
            "value": 2851192,
            "unit": "ns/op\t  681936 B/op\t    5893 allocs/op",
            "extra": "4096 times\n2 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "youen.peron@cgi.com",
            "name": "Youen Péron",
            "username": "youen"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "9b88a15706ae4fd0d3289178627e929c735711c1",
          "message": "fix: handle panics and recover gracefully when panics occure (#237)\n\n* fix: handle panics and recover gracefully when panics occure\r\n\r\n* docs: Update CHANGELOG.md\r\n\r\n---------\r\n\r\nCo-authored-by: Adrien Aury <44274230+adrienaury@users.noreply.github.com>",
          "timestamp": "2023-06-14T20:20:31+02:00",
          "tree_id": "8699df1f271c490549a9dbe9c222145355e0d228",
          "url": "https://github.com/CGI-FR/PIMO/commit/9b88a15706ae4fd0d3289178627e929c735711c1"
        },
        "date": 1686767688052,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkPimoRun",
            "value": 43515,
            "unit": "ns/op\t   16415 B/op\t     168 allocs/op",
            "extra": "259021 times\n2 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge",
            "value": 2714416,
            "unit": "ns/op\t  681721 B/op\t    5893 allocs/op",
            "extra": "4420 times\n2 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "44274230+adrienaury@users.noreply.github.com",
            "name": "Adrien Aury",
            "username": "adrienaury"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "8daf79d7b9b389444b730aa8d2332c730cf6bf64",
          "message": "fix: play panic recover (#238)\n\n* chore: ignore node_modules in go\r\n\r\n* chore: ignore node_modules in go\r\n\r\n* fix: don't panic in pimo play\r\n\r\n* fix: lint\r\n\r\n* docs: fix changelog\r\n\r\n* Update internal/app/pimo/play.go\r\n\r\nCo-authored-by: Youen Péron <youen.peron@cgi.com>\r\n\r\n---------\r\n\r\nCo-authored-by: Youen Péron <youen.peron@cgi.com>",
          "timestamp": "2023-06-15T09:16:44+02:00",
          "tree_id": "33fef08eb3e010a56a134e6483ebf942fed8e9cc",
          "url": "https://github.com/CGI-FR/PIMO/commit/8daf79d7b9b389444b730aa8d2332c730cf6bf64"
        },
        "date": 1686814353854,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkPimoRun",
            "value": 46144,
            "unit": "ns/op\t   16476 B/op\t     168 allocs/op",
            "extra": "238645 times\n2 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge",
            "value": 3113376,
            "unit": "ns/op\t  681536 B/op\t    5892 allocs/op",
            "extra": "3690 times\n2 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "youen.peron@cgi.com",
            "name": "Youen Péron",
            "username": "youen"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "a1b65f83595ec5190a0a6c2f44d93d60e852c3c2",
          "message": "chore: do not push major and minor image if beta version",
          "timestamp": "2023-06-27T08:56:20+02:00",
          "tree_id": "518c59a70d9f7cba16a0d387c7b9c0385df6e523",
          "url": "https://github.com/CGI-FR/PIMO/commit/a1b65f83595ec5190a0a6c2f44d93d60e852c3c2"
        },
        "date": 1687849875681,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkPimoRun",
            "value": 38749,
            "unit": "ns/op\t   16488 B/op\t     168 allocs/op",
            "extra": "294075 times\n2 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge",
            "value": 2878267,
            "unit": "ns/op\t  681606 B/op\t    5893 allocs/op",
            "extra": "3651 times\n2 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "44274230+adrienaury@users.noreply.github.com",
            "name": "Adrien Aury",
            "username": "adrienaury"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "6be731ce916c0cc5d9370d41dcddec87f1c5b2d6",
          "message": "feat(ff1): venom tests for improvements (#243)\n\n* feat(ff1): venom tests for improvements\r\n\r\n* feat(ff1): update ff1 model\r\n\r\n* feat(ff1): update ff1 mask model\r\n\r\n* feat(ff1): added custom domain\r\n\r\n* feat(ff1): added preserve chars outside of domain\r\n\r\n* feat(ff1): added onError template\r\n\r\n* feat(ff1): update jsonschema\r\n\r\n* feat(ff1): possibility to use empty value onError\r\n\r\n* feat(ff1): documentation\r\n\r\n* feat(ff1): fix venom tests\r\n\r\n* feat(ff1): use MaskFF1_v2 in template",
          "timestamp": "2023-07-03T17:31:28+02:00",
          "tree_id": "edfa6419798061392dd501dc465465fe2fc98f22",
          "url": "https://github.com/CGI-FR/PIMO/commit/6be731ce916c0cc5d9370d41dcddec87f1c5b2d6"
        },
        "date": 1688398961869,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkPimoRun",
            "value": 29880,
            "unit": "ns/op\t   16467 B/op\t     168 allocs/op",
            "extra": "377989 times\n2 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge",
            "value": 2146163,
            "unit": "ns/op\t  681891 B/op\t    5893 allocs/op",
            "extra": "5232 times\n2 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "44274230+adrienaury@users.noreply.github.com",
            "name": "Adrien Aury",
            "username": "adrienaury"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "146da8435bd7f2fd09b182cb36b5491a764e7e04",
          "message": "feat: dot selector (#244)\n\n* feat: dot selector\r\n\r\n* feat: pack and unpack jsonline\r\n\r\n* feat: packed source\r\n\r\n* refactor: allow Entry in Process\r\n\r\n* fix: allow chain masks on \".\" selector\r\n\r\n* test: wip! fix unit tests\r\n\r\n* test: fix unit tests\r\n\r\n* refactor: improvements\r\n\r\n* test: fix ff1 onError\r\n\r\n* test: fix unit tests\r\n\r\n* test: fix venom tests\r\n\r\n* refactor: NewPackedDictionary\r\n\r\n* refactor: PackedSource\r\n\r\n* refactor: revert useless refactoring of Process\r\n\r\n* docs: update changelog",
          "timestamp": "2023-07-04T17:37:51+02:00",
          "tree_id": "5940715a0baec4fb274c95a674943cb20f5d034e",
          "url": "https://github.com/CGI-FR/PIMO/commit/146da8435bd7f2fd09b182cb36b5491a764e7e04"
        },
        "date": 1688485966377,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkPimoRun",
            "value": 50680,
            "unit": "ns/op\t   18549 B/op\t     201 allocs/op",
            "extra": "228692 times\n2 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge",
            "value": 3194226,
            "unit": "ns/op\t  786617 B/op\t    7087 allocs/op",
            "extra": "3424 times\n2 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "44274230+adrienaury@users.noreply.github.com",
            "name": "Adrien Aury",
            "username": "adrienaury"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "6107c5432f2e89e1b0dcede81304c42dcbc602d1",
          "message": "test: dot selector (#247)\n\n* test: add missing venom tests\r\n\r\n* test: add missing venom test for pipe",
          "timestamp": "2023-07-05T09:47:10+02:00",
          "tree_id": "217e7f10526b058444580fca6aa378fc70efcd70",
          "url": "https://github.com/CGI-FR/PIMO/commit/6107c5432f2e89e1b0dcede81304c42dcbc602d1"
        },
        "date": 1688543977281,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkPimoRun",
            "value": 35182,
            "unit": "ns/op\t   18463 B/op\t     201 allocs/op",
            "extra": "327136 times\n2 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge",
            "value": 2488422,
            "unit": "ns/op\t  786608 B/op\t    7087 allocs/op",
            "extra": "4418 times\n2 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "44274230+adrienaury@users.noreply.github.com",
            "name": "Adrien Aury",
            "username": "adrienaury"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "7cbda6a00caaca202f6f9e1182f3a3c1be1fd4bf",
          "message": "feat: log on error (#248)\n\n* feat: wip! skip log file\r\n\r\n* feat: skip log file\r\n\r\n* fix: panic with empty-input\r\n\r\n* feat: catch-errors flag\r\n\r\n* fix: regression with repeat-until/while\r\n\r\n* fix: revert useless fix\r\n\r\n* feat: skip log file on repeaterprocess",
          "timestamp": "2023-07-06T11:38:43+02:00",
          "tree_id": "ae7f83678aac4434c3bf7fcdf28b7673ec0ea6de",
          "url": "https://github.com/CGI-FR/PIMO/commit/7cbda6a00caaca202f6f9e1182f3a3c1be1fd4bf"
        },
        "date": 1688636990426,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkPimoRun",
            "value": 32302,
            "unit": "ns/op\t   17441 B/op\t     180 allocs/op",
            "extra": "353178 times\n2 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge",
            "value": 2125193,
            "unit": "ns/op\t  683010 B/op\t    5905 allocs/op",
            "extra": "5221 times\n2 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "e7f1553f8b249440cb35ce6531a453e2271ed283",
          "message": "chore(deps): bump golang.org/x/text from 0.10.0 to 0.11.0 (#246)\n\nBumps [golang.org/x/text](https://github.com/golang/text) from 0.10.0 to 0.11.0.\r\n- [Release notes](https://github.com/golang/text/releases)\r\n- [Commits](https://github.com/golang/text/compare/v0.10.0...v0.11.0)\r\n\r\n---\r\nupdated-dependencies:\r\n- dependency-name: golang.org/x/text\r\n  dependency-type: direct:production\r\n  update-type: version-update:semver-minor\r\n...\r\n\r\nSigned-off-by: dependabot[bot] <support@github.com>\r\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2023-07-06T12:11:48+02:00",
          "tree_id": "c39cfb9c806c42c107162ff8cd67b2a82a179eb3",
          "url": "https://github.com/CGI-FR/PIMO/commit/e7f1553f8b249440cb35ce6531a453e2271ed283"
        },
        "date": 1688639185314,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkPimoRun",
            "value": 46777,
            "unit": "ns/op\t   17439 B/op\t     180 allocs/op",
            "extra": "226002 times\n2 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge",
            "value": 2811640,
            "unit": "ns/op\t  682528 B/op\t    5905 allocs/op",
            "extra": "3828 times\n2 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "44274230+adrienaury@users.noreply.github.com",
            "name": "Adrien Aury",
            "username": "adrienaury"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "58fcbab0f1ff993a7498eeeb3a925d0a38186633",
          "message": "doc: fix pimo play link in README",
          "timestamp": "2023-07-06T14:03:55+02:00",
          "tree_id": "d0862f62f75d33df94459b7e6655e19a763df15e",
          "url": "https://github.com/CGI-FR/PIMO/commit/58fcbab0f1ff993a7498eeeb3a925d0a38186633"
        },
        "date": 1688645769201,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkPimoRun",
            "value": 33796,
            "unit": "ns/op\t   17336 B/op\t     180 allocs/op",
            "extra": "330397 times\n2 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge",
            "value": 2229290,
            "unit": "ns/op\t  683040 B/op\t    5906 allocs/op",
            "extra": "5162 times\n2 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "1b083854d6ba615054bd21eb458d44cd9e82437f",
          "message": "chore(deps): bump github.com/labstack/echo/v4 from 4.10.2 to 4.11.1 (#251)\n\nBumps [github.com/labstack/echo/v4](https://github.com/labstack/echo) from 4.10.2 to 4.11.1.\r\n- [Release notes](https://github.com/labstack/echo/releases)\r\n- [Changelog](https://github.com/labstack/echo/blob/master/CHANGELOG.md)\r\n- [Commits](https://github.com/labstack/echo/compare/v4.10.2...v4.11.1)\r\n\r\n---\r\nupdated-dependencies:\r\n- dependency-name: github.com/labstack/echo/v4\r\n  dependency-type: direct:production\r\n  update-type: version-update:semver-minor\r\n...\r\n\r\nSigned-off-by: dependabot[bot] <support@github.com>\r\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2023-08-17T10:26:14+02:00",
          "tree_id": "77c848f63cafbe582d8501b47c7e68c1a82abf8a",
          "url": "https://github.com/CGI-FR/PIMO/commit/1b083854d6ba615054bd21eb458d44cd9e82437f"
        },
        "date": 1692261469344,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkPimoRun - ns/op",
            "value": 34499,
            "unit": "ns/op",
            "extra": "316089 times\n2 procs"
          },
          {
            "name": "BenchmarkPimoRun - B/op",
            "value": 17369,
            "unit": "B/op",
            "extra": "316089 times\n2 procs"
          },
          {
            "name": "BenchmarkPimoRun - allocs/op",
            "value": 180,
            "unit": "allocs/op",
            "extra": "316089 times\n2 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge - ns/op",
            "value": 2223757,
            "unit": "ns/op",
            "extra": "4956 times\n2 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge - B/op",
            "value": 683113,
            "unit": "B/op",
            "extra": "4956 times\n2 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge - allocs/op",
            "value": 5905,
            "unit": "allocs/op",
            "extra": "4956 times\n2 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "94693a717a89041534e03cf7b5589a9e4c1c97b9",
          "message": "chore(deps): bump github.com/rs/zerolog from 1.29.1 to 1.30.0 (#252)\n\nBumps [github.com/rs/zerolog](https://github.com/rs/zerolog) from 1.29.1 to 1.30.0.\r\n- [Release notes](https://github.com/rs/zerolog/releases)\r\n- [Commits](https://github.com/rs/zerolog/compare/v1.29.1...v1.30.0)\r\n\r\n---\r\nupdated-dependencies:\r\n- dependency-name: github.com/rs/zerolog\r\n  dependency-type: direct:production\r\n  update-type: version-update:semver-minor\r\n...\r\n\r\nSigned-off-by: dependabot[bot] <support@github.com>\r\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2023-08-17T11:03:17+02:00",
          "tree_id": "a576f5ce6a7d97030e9b0787a4c17b0bfca87c7f",
          "url": "https://github.com/CGI-FR/PIMO/commit/94693a717a89041534e03cf7b5589a9e4c1c97b9"
        },
        "date": 1692263837670,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkPimoRun - ns/op",
            "value": 49809,
            "unit": "ns/op",
            "extra": "217339 times\n2 procs"
          },
          {
            "name": "BenchmarkPimoRun - B/op",
            "value": 17473,
            "unit": "B/op",
            "extra": "217339 times\n2 procs"
          },
          {
            "name": "BenchmarkPimoRun - allocs/op",
            "value": 180,
            "unit": "allocs/op",
            "extra": "217339 times\n2 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge - ns/op",
            "value": 2963174,
            "unit": "ns/op",
            "extra": "3764 times\n2 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge - B/op",
            "value": 682592,
            "unit": "B/op",
            "extra": "3764 times\n2 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge - allocs/op",
            "value": 5905,
            "unit": "allocs/op",
            "extra": "3764 times\n2 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "758cb81d332a0cb746ac81881b32cfb409ad9691",
          "message": "chore(deps): bump golang.org/x/text from 0.11.0 to 0.12.0 (#253)\n\nBumps [golang.org/x/text](https://github.com/golang/text) from 0.11.0 to 0.12.0.\r\n- [Release notes](https://github.com/golang/text/releases)\r\n- [Commits](https://github.com/golang/text/compare/v0.11.0...v0.12.0)\r\n\r\n---\r\nupdated-dependencies:\r\n- dependency-name: golang.org/x/text\r\n  dependency-type: direct:production\r\n  update-type: version-update:semver-minor\r\n...\r\n\r\nSigned-off-by: dependabot[bot] <support@github.com>\r\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2023-08-17T16:49:12+02:00",
          "tree_id": "bd8994c88b8bb2b032d416a9a6b3718c79f532ee",
          "url": "https://github.com/CGI-FR/PIMO/commit/758cb81d332a0cb746ac81881b32cfb409ad9691"
        },
        "date": 1692284426675,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkPimoRun - ns/op",
            "value": 34378,
            "unit": "ns/op",
            "extra": "316144 times\n2 procs"
          },
          {
            "name": "BenchmarkPimoRun - B/op",
            "value": 17369,
            "unit": "B/op",
            "extra": "316144 times\n2 procs"
          },
          {
            "name": "BenchmarkPimoRun - allocs/op",
            "value": 180,
            "unit": "allocs/op",
            "extra": "316144 times\n2 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge - ns/op",
            "value": 2225014,
            "unit": "ns/op",
            "extra": "4834 times\n2 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge - B/op",
            "value": 682580,
            "unit": "B/op",
            "extra": "4834 times\n2 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge - allocs/op",
            "value": 5905,
            "unit": "allocs/op",
            "extra": "4834 times\n2 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "89643755+giraud10@users.noreply.github.com",
            "name": "giraud10",
            "username": "giraud10"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "c3c16858c495e20161d27f7fab385d8ab45e3617",
          "message": "docs: add pimo schema (#265)",
          "timestamp": "2023-10-12T21:40:19+02:00",
          "tree_id": "29c28f2045f9ca9fe7958d039825c540da2de333",
          "url": "https://github.com/CGI-FR/PIMO/commit/c3c16858c495e20161d27f7fab385d8ab45e3617"
        },
        "date": 1697140332614,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkPimoRun - ns/op",
            "value": 35003,
            "unit": "ns/op",
            "extra": "310863 times\n2 procs"
          },
          {
            "name": "BenchmarkPimoRun - B/op",
            "value": 17382,
            "unit": "B/op",
            "extra": "310863 times\n2 procs"
          },
          {
            "name": "BenchmarkPimoRun - allocs/op",
            "value": 180,
            "unit": "allocs/op",
            "extra": "310863 times\n2 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge - ns/op",
            "value": 2264027,
            "unit": "ns/op",
            "extra": "5052 times\n2 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge - B/op",
            "value": 683047,
            "unit": "B/op",
            "extra": "5052 times\n2 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge - allocs/op",
            "value": 5905,
            "unit": "allocs/op",
            "extra": "5052 times\n2 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "youen.peron@cgi.com",
            "name": "Youen Péron",
            "username": "youen"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "73b17b56956425c929d370cc40a56b7d2d70dd6b",
          "message": "Feat xml support (#270)\n\n* feat: préparation des fichiers pour intégration de xixo\r\n\r\n* feat:traitement xml v1 avec un problème de mask identique à régler\r\n\r\n* feat: TestCallableMapSource\r\n\r\n* feat: add setValue to callableMapSource\r\n\r\n* feat: XML version 1 done\r\n\r\n* feat: ajouter les documentations et test yaml\r\n\r\n* feat: mise à jour de xixo\r\n\r\n* feat: ajouter test avec attributs\r\n\r\n* feat: add venom test and update README\r\n\r\n* fix: seed for xml\r\n\r\n* feat: upgrade xixo to v0.1.5\r\n\r\n* fix: upgrade xixo\r\n\r\n* fix: conflict with --seed shortcut and --secure shortcut in pimo play\r\n\r\n* feat: support seed from cli for xml parsing\r\n\r\n* chore: restore go.mod in node_modules\r\n\r\n* feat: update xixo version 1.7\r\n\r\n---------\r\n\r\nCo-authored-by: Jianchao Ma <jianchao.ma@cgi.com>\r\nCo-authored-by: Adrien Aury <adrien.aury@cgi.com>",
          "timestamp": "2023-11-20T16:05:13+01:00",
          "tree_id": "3c5f6dce1fde975103bfa7fa4fb48f9d75508d69",
          "url": "https://github.com/CGI-FR/PIMO/commit/73b17b56956425c929d370cc40a56b7d2d70dd6b"
        },
        "date": 1700493231484,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkPimoRun - ns/op",
            "value": 26295,
            "unit": "ns/op",
            "extra": "424832 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRun - B/op",
            "value": 17475,
            "unit": "B/op",
            "extra": "424832 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRun - allocs/op",
            "value": 181,
            "unit": "allocs/op",
            "extra": "424832 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge - ns/op",
            "value": 1770397,
            "unit": "ns/op",
            "extra": "6531 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge - B/op",
            "value": 683056,
            "unit": "B/op",
            "extra": "6531 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge - allocs/op",
            "value": 5905,
            "unit": "allocs/op",
            "extra": "6531 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "ee96c9b5ebe67b1d23dff8f852f3639551a1e3a8",
          "message": "chore(deps): bump golang.org/x/net from 0.12.0 to 0.17.0 (#273)\n\nBumps [golang.org/x/net](https://github.com/golang/net) from 0.12.0 to 0.17.0.\r\n- [Commits](https://github.com/golang/net/compare/v0.12.0...v0.17.0)\r\n\r\n---\r\nupdated-dependencies:\r\n- dependency-name: golang.org/x/net\r\n  dependency-type: indirect\r\n...\r\n\r\nSigned-off-by: dependabot[bot] <support@github.com>\r\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2023-11-20T21:26:49+01:00",
          "tree_id": "ff10cac61f768e00df8cac00087cdd167ac23c80",
          "url": "https://github.com/CGI-FR/PIMO/commit/ee96c9b5ebe67b1d23dff8f852f3639551a1e3a8"
        },
        "date": 1700512511523,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkPimoRun - ns/op",
            "value": 26803,
            "unit": "ns/op",
            "extra": "380359 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRun - B/op",
            "value": 17400,
            "unit": "B/op",
            "extra": "380359 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRun - allocs/op",
            "value": 181,
            "unit": "allocs/op",
            "extra": "380359 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge - ns/op",
            "value": 1698695,
            "unit": "ns/op",
            "extra": "6769 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge - B/op",
            "value": 682976,
            "unit": "B/op",
            "extra": "6769 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge - allocs/op",
            "value": 5906,
            "unit": "allocs/op",
            "extra": "6769 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "5c6d6fb54b3157a6e7611815c5ef64df3e93fcbf",
          "message": "chore(deps): bump golang.org/x/text from 0.12.0 to 0.14.0 (#268)\n\nBumps [golang.org/x/text](https://github.com/golang/text) from 0.12.0 to 0.14.0.\r\n- [Release notes](https://github.com/golang/text/releases)\r\n- [Commits](https://github.com/golang/text/compare/v0.12.0...v0.14.0)\r\n\r\n---\r\nupdated-dependencies:\r\n- dependency-name: golang.org/x/text\r\n  dependency-type: direct:production\r\n  update-type: version-update:semver-minor\r\n...\r\n\r\nSigned-off-by: dependabot[bot] <support@github.com>\r\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2023-11-20T21:36:49+01:00",
          "tree_id": "9bde516af3fc4d28d8eb451a3ab069eaa608f418",
          "url": "https://github.com/CGI-FR/PIMO/commit/5c6d6fb54b3157a6e7611815c5ef64df3e93fcbf"
        },
        "date": 1700513119689,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkPimoRun - ns/op",
            "value": 27010,
            "unit": "ns/op",
            "extra": "431182 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRun - B/op",
            "value": 17463,
            "unit": "B/op",
            "extra": "431182 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRun - allocs/op",
            "value": 181,
            "unit": "allocs/op",
            "extra": "431182 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge - ns/op",
            "value": 1754414,
            "unit": "ns/op",
            "extra": "6613 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge - B/op",
            "value": 682971,
            "unit": "B/op",
            "extra": "6613 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge - allocs/op",
            "value": 5905,
            "unit": "allocs/op",
            "extra": "6613 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "f7290549449d48fa0d1f0af82342a92e265bb35b",
          "message": "chore(deps): bump github.com/labstack/echo/v4 from 4.11.1 to 4.11.3 (#269)\n\nBumps [github.com/labstack/echo/v4](https://github.com/labstack/echo) from 4.11.1 to 4.11.3.\r\n- [Release notes](https://github.com/labstack/echo/releases)\r\n- [Changelog](https://github.com/labstack/echo/blob/master/CHANGELOG.md)\r\n- [Commits](https://github.com/labstack/echo/compare/v4.11.1...v4.11.3)\r\n\r\n---\r\nupdated-dependencies:\r\n- dependency-name: github.com/labstack/echo/v4\r\n  dependency-type: direct:production\r\n  update-type: version-update:semver-patch\r\n...\r\n\r\nSigned-off-by: dependabot[bot] <support@github.com>\r\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2023-11-20T21:48:00+01:00",
          "tree_id": "1bce47da6004a9ba769944e7569e371ea6aec1f2",
          "url": "https://github.com/CGI-FR/PIMO/commit/f7290549449d48fa0d1f0af82342a92e265bb35b"
        },
        "date": 1700513784167,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkPimoRun - ns/op",
            "value": 28261,
            "unit": "ns/op",
            "extra": "368366 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRun - B/op",
            "value": 17426,
            "unit": "B/op",
            "extra": "368366 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRun - allocs/op",
            "value": 181,
            "unit": "allocs/op",
            "extra": "368366 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge - ns/op",
            "value": 1760834,
            "unit": "ns/op",
            "extra": "6430 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge - B/op",
            "value": 683108,
            "unit": "B/op",
            "extra": "6430 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge - allocs/op",
            "value": 5906,
            "unit": "allocs/op",
            "extra": "6430 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "dd63234ca426fc77fb5daacc35942b7f1c499f0b",
          "message": "chore(deps): bump github.com/rs/zerolog from 1.30.0 to 1.31.0 (#261)\n\nBumps [github.com/rs/zerolog](https://github.com/rs/zerolog) from 1.30.0 to 1.31.0.\r\n- [Release notes](https://github.com/rs/zerolog/releases)\r\n- [Commits](https://github.com/rs/zerolog/compare/v1.30.0...v1.31.0)\r\n\r\n---\r\nupdated-dependencies:\r\n- dependency-name: github.com/rs/zerolog\r\n  dependency-type: direct:production\r\n  update-type: version-update:semver-minor\r\n...\r\n\r\nSigned-off-by: dependabot[bot] <support@github.com>\r\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2023-11-20T22:03:04+01:00",
          "tree_id": "a9c87fb742986f2a9ad701a19135b9a34ed6bbe8",
          "url": "https://github.com/CGI-FR/PIMO/commit/dd63234ca426fc77fb5daacc35942b7f1c499f0b"
        },
        "date": 1700514701902,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkPimoRun - ns/op",
            "value": 26574,
            "unit": "ns/op",
            "extra": "422770 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRun - B/op",
            "value": 17319,
            "unit": "B/op",
            "extra": "422770 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRun - allocs/op",
            "value": 181,
            "unit": "allocs/op",
            "extra": "422770 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge - ns/op",
            "value": 1767105,
            "unit": "ns/op",
            "extra": "6620 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge - B/op",
            "value": 683026,
            "unit": "B/op",
            "extra": "6620 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge - allocs/op",
            "value": 5905,
            "unit": "allocs/op",
            "extra": "6620 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "56e47e07b3710ff542a163885bf60ec7feac1199",
          "message": "chore(deps): bump github.com/goccy/go-yaml from 1.11.0 to 1.11.2 (#259)\n\nBumps [github.com/goccy/go-yaml](https://github.com/goccy/go-yaml) from 1.11.0 to 1.11.2.\r\n- [Release notes](https://github.com/goccy/go-yaml/releases)\r\n- [Changelog](https://github.com/goccy/go-yaml/blob/master/CHANGELOG.md)\r\n- [Commits](https://github.com/goccy/go-yaml/compare/v1.11.0...v1.11.2)\r\n\r\n---\r\nupdated-dependencies:\r\n- dependency-name: github.com/goccy/go-yaml\r\n  dependency-type: direct:production\r\n  update-type: version-update:semver-patch\r\n...\r\n\r\nSigned-off-by: dependabot[bot] <support@github.com>\r\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2023-11-20T22:13:20+01:00",
          "tree_id": "2b047c4c994ed47e30d16c7d9ff3075e8c884f26",
          "url": "https://github.com/CGI-FR/PIMO/commit/56e47e07b3710ff542a163885bf60ec7feac1199"
        },
        "date": 1700515302181,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkPimoRun - ns/op",
            "value": 26771,
            "unit": "ns/op",
            "extra": "437335 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRun - B/op",
            "value": 17450,
            "unit": "B/op",
            "extra": "437335 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRun - allocs/op",
            "value": 181,
            "unit": "allocs/op",
            "extra": "437335 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge - ns/op",
            "value": 1731136,
            "unit": "ns/op",
            "extra": "6631 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge - B/op",
            "value": 683015,
            "unit": "B/op",
            "extra": "6631 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge - allocs/op",
            "value": 5906,
            "unit": "allocs/op",
            "extra": "6631 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "4280b7c6b969f9de07dfb27b9411e577b83a9bd5",
          "message": "chore(deps): bump github.com/invopop/jsonschema from 0.7.0 to 0.12.0 (#264)\n\n* chore(deps): bump github.com/invopop/jsonschema from 0.7.0 to 0.12.0\r\n\r\nBumps [github.com/invopop/jsonschema](https://github.com/invopop/jsonschema) from 0.7.0 to 0.12.0.\r\n- [Commits](https://github.com/invopop/jsonschema/compare/v0.7.0...v0.12.0)\r\n\r\n---\r\nupdated-dependencies:\r\n- dependency-name: github.com/invopop/jsonschema\r\n  dependency-type: direct:production\r\n  update-type: version-update:semver-minor\r\n...\r\n\r\nSigned-off-by: dependabot[bot] <support@github.com>\r\n\r\n* chore: upgrade jsonschema\r\n\r\n---------\r\n\r\nSigned-off-by: dependabot[bot] <support@github.com>\r\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>\r\nCo-authored-by: Adrien Aury <44274230+adrienaury@users.noreply.github.com>",
          "timestamp": "2023-11-20T22:40:42+01:00",
          "tree_id": "326ba997bdce9716c2a2767a3878ff9512a66953",
          "url": "https://github.com/CGI-FR/PIMO/commit/4280b7c6b969f9de07dfb27b9411e577b83a9bd5"
        },
        "date": 1700516936897,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkPimoRun - ns/op",
            "value": 27466,
            "unit": "ns/op",
            "extra": "381463 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRun - B/op",
            "value": 17398,
            "unit": "B/op",
            "extra": "381463 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRun - allocs/op",
            "value": 181,
            "unit": "allocs/op",
            "extra": "381463 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge - ns/op",
            "value": 1743509,
            "unit": "ns/op",
            "extra": "6642 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge - B/op",
            "value": 682970,
            "unit": "B/op",
            "extra": "6642 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge - allocs/op",
            "value": 5905,
            "unit": "allocs/op",
            "extra": "6642 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "eba7bc5447d673f1a1eb481c55981879f34c233e",
          "message": "chore(deps): bump github.com/spf13/cobra from 1.7.0 to 1.8.0 (#275)\n\nBumps [github.com/spf13/cobra](https://github.com/spf13/cobra) from 1.7.0 to 1.8.0.\r\n- [Release notes](https://github.com/spf13/cobra/releases)\r\n- [Commits](https://github.com/spf13/cobra/compare/v1.7.0...v1.8.0)\r\n\r\n---\r\nupdated-dependencies:\r\n- dependency-name: github.com/spf13/cobra\r\n  dependency-type: direct:production\r\n  update-type: version-update:semver-minor\r\n...\r\n\r\nSigned-off-by: dependabot[bot] <support@github.com>\r\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2023-11-22T13:55:49+01:00",
          "tree_id": "50b191d2486c29a248b7b894c0f73b2bc25289d9",
          "url": "https://github.com/CGI-FR/PIMO/commit/eba7bc5447d673f1a1eb481c55981879f34c233e"
        },
        "date": 1700658261541,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkPimoRun - ns/op",
            "value": 26338,
            "unit": "ns/op",
            "extra": "424250 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRun - B/op",
            "value": 17477,
            "unit": "B/op",
            "extra": "424250 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRun - allocs/op",
            "value": 181,
            "unit": "allocs/op",
            "extra": "424250 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge - ns/op",
            "value": 1714965,
            "unit": "ns/op",
            "extra": "6086 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge - B/op",
            "value": 682631,
            "unit": "B/op",
            "extra": "6086 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge - allocs/op",
            "value": 5905,
            "unit": "allocs/op",
            "extra": "6086 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "c8077d37e86e7132d693a5f8c3b1396b4ee86c3f",
          "message": "chore(deps): bump github.com/mattn/go-isatty from 0.0.19 to 0.0.20 (#274)\n\nBumps [github.com/mattn/go-isatty](https://github.com/mattn/go-isatty) from 0.0.19 to 0.0.20.\r\n- [Commits](https://github.com/mattn/go-isatty/compare/v0.0.19...v0.0.20)\r\n\r\n---\r\nupdated-dependencies:\r\n- dependency-name: github.com/mattn/go-isatty\r\n  dependency-type: direct:production\r\n  update-type: version-update:semver-patch\r\n...\r\n\r\nSigned-off-by: dependabot[bot] <support@github.com>\r\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2023-11-22T15:11:52+01:00",
          "tree_id": "a7660ee0b5a3172e89188279e1a105f171d6c58c",
          "url": "https://github.com/CGI-FR/PIMO/commit/c8077d37e86e7132d693a5f8c3b1396b4ee86c3f"
        },
        "date": 1700662832136,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkPimoRun - ns/op",
            "value": 26117,
            "unit": "ns/op",
            "extra": "429517 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRun - B/op",
            "value": 17466,
            "unit": "B/op",
            "extra": "429517 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRun - allocs/op",
            "value": 181,
            "unit": "allocs/op",
            "extra": "429517 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge - ns/op",
            "value": 1784161,
            "unit": "ns/op",
            "extra": "6465 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge - B/op",
            "value": 683106,
            "unit": "B/op",
            "extra": "6465 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge - allocs/op",
            "value": 5906,
            "unit": "allocs/op",
            "extra": "6465 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "youen.peron@cgi.com",
            "name": "Youen Péron",
            "username": "youen"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "752f1728d52647c3189de163f6db9f4955bea3a5",
          "message": "Feat new mask find in csv (#276)\n\n* feat: init fonction and add TestFactoryShouldCreateAMask\r\n\r\n* feat: change template.template en template.engine\r\n\r\n* feat(findincsv): exact match with csv\r\n\r\n* feat: add test without header and without match\r\n\r\n* feat: add maskFactory in pimp.go and add venom test exactmatch\r\n\r\n* feat: add template uri test unitaire and test venom\r\n\r\n* feat: add venom test with comments and different separator\r\n\r\n* feat(findInCsv): add venom test for fieldsPerRecord all or pass limite\r\n\r\n* feat(findInCsv): add venom test with index and without header\r\n\r\n* feat(findInCsv): add function get expectedResult and TU\r\n\r\n* feat(findInCsv): refactor getExpectedResult and venom test expected many\r\n\r\n* feat(findInCsv): add gestion error and unit test no match\r\n\r\n* feat(findInCsv): add venom test expected many return list empty\r\n\r\n* feat(findInCsv): add jaccardMatch in model et maskEngine\r\n\r\n* feat(findInCsv): add Unit Test JaccardFindMatch with 2 smae string\r\n\r\n* feat(findInCsv): add jaccardMatch functions\r\n\r\n* feat(findincsv): add test similar match\r\n\r\n* feat(findincsv): change convertStringToSet to seperate string to letters\r\n\r\n* feat(findincsv): add test similar match header=false\r\n\r\n* feat(findincsv): change convertStringToSet to get bigrammes\r\n\r\n* feat(findincsv): add test exact+jaccard match and update jsonschema\r\n\r\n* feat(findincsv): update test csv and exactmatch result pass jaccard\r\n\r\n* feat(findincsv): add test exactmatch find nothing return error\r\n\r\n* refactor: separate JaccardMatch from Mask\r\n\r\n* feat(findincsv): add venom test exact+jaccard should return 2 results\r\n\r\n* feat(findincsv): add test exact+jaccard return list in right order\r\n\r\n* feat(findincsv): update CHANGELOG.md\r\n\r\n* feat(findincsv): add README version incomplet\r\n\r\n* feat(findincsv): update readme and changelog for new mask\r\n\r\n* feat(findincsv): add bench test with a large volume csv file\r\n\r\n* feat: add Iteration N times bench test\r\n\r\n* feat: add Jaccard distance test\r\n\r\n* fix(findincsv): remplace ioutil.TempFile with os.CreatFile\r\n\r\n* refactor: change benchtest findincsv with a local file\r\n\r\n---------\r\n\r\nCo-authored-by: jianchao.ma <jianchao.ma@cgi.com>",
          "timestamp": "2023-12-21T16:23:10+01:00",
          "tree_id": "e1462033fbebcc3c908a131b8ebb5de53851cb57",
          "url": "https://github.com/CGI-FR/PIMO/commit/752f1728d52647c3189de163f6db9f4955bea3a5"
        },
        "date": 1703172770152,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkPimoRun - ns/op",
            "value": 27993,
            "unit": "ns/op",
            "extra": "413100 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRun - B/op",
            "value": 17336,
            "unit": "B/op",
            "extra": "413100 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRun - allocs/op",
            "value": 181,
            "unit": "allocs/op",
            "extra": "413100 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge - ns/op",
            "value": 1754185,
            "unit": "ns/op",
            "extra": "6494 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge - B/op",
            "value": 683007,
            "unit": "B/op",
            "extra": "6494 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge - allocs/op",
            "value": 5905,
            "unit": "allocs/op",
            "extra": "6494 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration - ns/op",
            "value": 92717725,
            "unit": "ns/op",
            "extra": "438 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration - B/op",
            "value": 37717541,
            "unit": "B/op",
            "extra": "438 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration - allocs/op",
            "value": 602176,
            "unit": "allocs/op",
            "extra": "438 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume - ns/op",
            "value": 50784,
            "unit": "ns/op",
            "extra": "239554 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume - B/op",
            "value": 26108,
            "unit": "B/op",
            "extra": "239554 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume - allocs/op",
            "value": 376,
            "unit": "allocs/op",
            "extra": "239554 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "44274230+adrienaury@users.noreply.github.com",
            "name": "Adrien Aury",
            "username": "adrienaury"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "c0c663ace1ba62cf598a3d6d86cb6f0d0c0120e8",
          "message": "feat: serve pimo via http server (#279)\n\n* feat(serve): add command\r\n\r\n* feat(serve): add endpoint with payload\r\n\r\n* feat(serve): fix string problem\r\n\r\n* feat(serve): fix string problem\r\n\r\n* feat(serve): fix string problem\r\n\r\n* feat(serve): use option\r\n\r\n* feat(serve): venom test\r\n\r\n* feat(serve): fix venom test\r\n\r\n* feat(serve): update changelog\r\n\r\n* feat(serve): fix XIXO safe copy",
          "timestamp": "2023-12-23T18:50:32+01:00",
          "tree_id": "f033b972138c438dc15d781938e1d541131d0671",
          "url": "https://github.com/CGI-FR/PIMO/commit/c0c663ace1ba62cf598a3d6d86cb6f0d0c0120e8"
        },
        "date": 1703354404311,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkPimoRun - ns/op",
            "value": 29013,
            "unit": "ns/op",
            "extra": "419610 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRun - B/op",
            "value": 17325,
            "unit": "B/op",
            "extra": "419610 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRun - allocs/op",
            "value": 181,
            "unit": "allocs/op",
            "extra": "419610 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge - ns/op",
            "value": 1840575,
            "unit": "ns/op",
            "extra": "6295 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge - B/op",
            "value": 683169,
            "unit": "B/op",
            "extra": "6295 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge - allocs/op",
            "value": 5906,
            "unit": "allocs/op",
            "extra": "6295 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration - ns/op",
            "value": 91973887,
            "unit": "ns/op",
            "extra": "418 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration - B/op",
            "value": 36168195,
            "unit": "B/op",
            "extra": "418 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration - allocs/op",
            "value": 577903,
            "unit": "allocs/op",
            "extra": "418 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume - ns/op",
            "value": 49484,
            "unit": "ns/op",
            "extra": "222187 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume - B/op",
            "value": 25778,
            "unit": "B/op",
            "extra": "222187 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume - allocs/op",
            "value": 376,
            "unit": "allocs/op",
            "extra": "222187 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "44274230+adrienaury@users.noreply.github.com",
            "name": "Adrien Aury",
            "username": "adrienaury"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "919fdf00bc13b1395871b649e3bf9db31e06b313",
          "message": "fix: bug with contexts (#280)",
          "timestamp": "2023-12-23T22:59:07+01:00",
          "tree_id": "4dbd901ca182ad9fabf4134bf4de85040e2e104e",
          "url": "https://github.com/CGI-FR/PIMO/commit/919fdf00bc13b1395871b649e3bf9db31e06b313"
        },
        "date": 1703369303762,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkPimoRun - ns/op",
            "value": 28204,
            "unit": "ns/op",
            "extra": "359838 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRun - B/op",
            "value": 18626,
            "unit": "B/op",
            "extra": "359838 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRun - allocs/op",
            "value": 196,
            "unit": "allocs/op",
            "extra": "359838 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge - ns/op",
            "value": 1755190,
            "unit": "ns/op",
            "extra": "6495 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge - B/op",
            "value": 685183,
            "unit": "B/op",
            "extra": "6495 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge - allocs/op",
            "value": 5937,
            "unit": "allocs/op",
            "extra": "6495 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration - ns/op",
            "value": 91351279,
            "unit": "ns/op",
            "extra": "435 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration - B/op",
            "value": 37489049,
            "unit": "B/op",
            "extra": "435 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration - allocs/op",
            "value": 598552,
            "unit": "allocs/op",
            "extra": "435 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume - ns/op",
            "value": 48246,
            "unit": "ns/op",
            "extra": "219784 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume - B/op",
            "value": 25810,
            "unit": "B/op",
            "extra": "219784 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume - allocs/op",
            "value": 376,
            "unit": "allocs/op",
            "extra": "219784 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "231109228281f9ec2b6692d4c2045d5ce4a7026a",
          "message": "chore(deps): bump github.com/labstack/echo/v4 from 4.11.3 to 4.11.4 (#278)\n\nBumps [github.com/labstack/echo/v4](https://github.com/labstack/echo) from 4.11.3 to 4.11.4.\r\n- [Release notes](https://github.com/labstack/echo/releases)\r\n- [Changelog](https://github.com/labstack/echo/blob/master/CHANGELOG.md)\r\n- [Commits](https://github.com/labstack/echo/compare/v4.11.3...v4.11.4)\r\n\r\n---\r\nupdated-dependencies:\r\n- dependency-name: github.com/labstack/echo/v4\r\n  dependency-type: direct:production\r\n  update-type: version-update:semver-patch\r\n...\r\n\r\nSigned-off-by: dependabot[bot] <support@github.com>\r\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2023-12-24T22:11:21+01:00",
          "tree_id": "c3cef05752dc8fb10bc7a408802288b5bc2bd72d",
          "url": "https://github.com/CGI-FR/PIMO/commit/231109228281f9ec2b6692d4c2045d5ce4a7026a"
        },
        "date": 1703452845396,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkPimoRun - ns/op",
            "value": 28569,
            "unit": "ns/op",
            "extra": "384907 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRun - B/op",
            "value": 18591,
            "unit": "B/op",
            "extra": "384907 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRun - allocs/op",
            "value": 196,
            "unit": "allocs/op",
            "extra": "384907 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge - ns/op",
            "value": 1752385,
            "unit": "ns/op",
            "extra": "6700 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge - B/op",
            "value": 685208,
            "unit": "B/op",
            "extra": "6700 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge - allocs/op",
            "value": 5938,
            "unit": "allocs/op",
            "extra": "6700 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration - ns/op",
            "value": 92759179,
            "unit": "ns/op",
            "extra": "439 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration - B/op",
            "value": 37794854,
            "unit": "B/op",
            "extra": "439 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration - allocs/op",
            "value": 603402,
            "unit": "allocs/op",
            "extra": "439 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume - ns/op",
            "value": 48695,
            "unit": "ns/op",
            "extra": "253503 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume - B/op",
            "value": 25927,
            "unit": "B/op",
            "extra": "253503 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume - allocs/op",
            "value": 376,
            "unit": "allocs/op",
            "extra": "253503 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "44274230+adrienaury@users.noreply.github.com",
            "name": "Adrien Aury",
            "username": "adrienaury"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "95a7f7d1a7937f8a2c1a831a7bda3f4930e253ed",
          "message": "feat: max buffer size (#282)",
          "timestamp": "2024-01-12T15:38:20+01:00",
          "tree_id": "14dee75c594b3f50edaadfdd928afe3a8a0e4fa0",
          "url": "https://github.com/CGI-FR/PIMO/commit/95a7f7d1a7937f8a2c1a831a7bda3f4930e253ed"
        },
        "date": 1705070880249,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkPimoRun - ns/op",
            "value": 26874,
            "unit": "ns/op",
            "extra": "411393 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRun - B/op",
            "value": 18539,
            "unit": "B/op",
            "extra": "411393 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRun - allocs/op",
            "value": 196,
            "unit": "allocs/op",
            "extra": "411393 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge - ns/op",
            "value": 1770961,
            "unit": "ns/op",
            "extra": "6642 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge - B/op",
            "value": 685152,
            "unit": "B/op",
            "extra": "6642 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge - allocs/op",
            "value": 5937,
            "unit": "allocs/op",
            "extra": "6642 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration - ns/op",
            "value": 92588562,
            "unit": "ns/op",
            "extra": "439 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration - B/op",
            "value": 37795299,
            "unit": "B/op",
            "extra": "439 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration - allocs/op",
            "value": 603404,
            "unit": "allocs/op",
            "extra": "439 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume - ns/op",
            "value": 46370,
            "unit": "ns/op",
            "extra": "246874 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume - B/op",
            "value": 26011,
            "unit": "B/op",
            "extra": "246874 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume - allocs/op",
            "value": 376,
            "unit": "allocs/op",
            "extra": "246874 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "adrien.aury@cgi.com",
            "name": "aurya",
            "username": "adrienaury"
          },
          "committer": {
            "email": "adrien.aury@cgi.com",
            "name": "aurya",
            "username": "adrienaury"
          },
          "distinct": true,
          "id": "ace50b70d6854f22392ad270462d7c689892e7a1",
          "message": "fix: correct default value for buffer-size",
          "timestamp": "2024-01-12T15:40:28Z",
          "tree_id": "29cc8755664c84d08a8f6c7b0b26f29ebb7a4698",
          "url": "https://github.com/CGI-FR/PIMO/commit/ace50b70d6854f22392ad270462d7c689892e7a1"
        },
        "date": 1705074606278,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkPimoRun - ns/op",
            "value": 28761,
            "unit": "ns/op",
            "extra": "368366 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRun - B/op",
            "value": 18626,
            "unit": "B/op",
            "extra": "368366 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRun - allocs/op",
            "value": 196,
            "unit": "allocs/op",
            "extra": "368366 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge - ns/op",
            "value": 1748138,
            "unit": "ns/op",
            "extra": "6762 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge - B/op",
            "value": 685105,
            "unit": "B/op",
            "extra": "6762 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge - allocs/op",
            "value": 5938,
            "unit": "allocs/op",
            "extra": "6762 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration - ns/op",
            "value": 93385566,
            "unit": "ns/op",
            "extra": "445 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration - B/op",
            "value": 38254475,
            "unit": "B/op",
            "extra": "445 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration - allocs/op",
            "value": 610684,
            "unit": "allocs/op",
            "extra": "445 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume - ns/op",
            "value": 49804,
            "unit": "ns/op",
            "extra": "238515 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume - B/op",
            "value": 26122,
            "unit": "B/op",
            "extra": "238515 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume - allocs/op",
            "value": 376,
            "unit": "allocs/op",
            "extra": "238515 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "114090113+Chao-Ma5566@users.noreply.github.com",
            "name": "Chao-Ma5566",
            "username": "Chao-Ma5566"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "5fa4e5490697db19831e917cccf3f78105d24c4c",
          "message": "Merge pull request #281 from CGI-FR/272-proposal-xml-mask-for-xml-in-json\n\n272 proposal xml mask for xml in json",
          "timestamp": "2024-01-22T17:52:05+01:00",
          "tree_id": "8de280a39ba964ca3a613b7afdeb797c96ef3bbf",
          "url": "https://github.com/CGI-FR/PIMO/commit/5fa4e5490697db19831e917cccf3f78105d24c4c"
        },
        "date": 1705942893490,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkPimoRun - ns/op",
            "value": 30076,
            "unit": "ns/op",
            "extra": "339148 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRun - B/op",
            "value": 18676,
            "unit": "B/op",
            "extra": "339148 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRun - allocs/op",
            "value": 196,
            "unit": "allocs/op",
            "extra": "339148 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge - ns/op",
            "value": 1752302,
            "unit": "ns/op",
            "extra": "6385 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge - B/op",
            "value": 685269,
            "unit": "B/op",
            "extra": "6385 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge - allocs/op",
            "value": 5938,
            "unit": "allocs/op",
            "extra": "6385 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration - ns/op",
            "value": 92996086,
            "unit": "ns/op",
            "extra": "436 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration - B/op",
            "value": 37566864,
            "unit": "B/op",
            "extra": "436 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration - allocs/op",
            "value": 599768,
            "unit": "allocs/op",
            "extra": "436 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume - ns/op",
            "value": 46687,
            "unit": "ns/op",
            "extra": "244647 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume - B/op",
            "value": 26039,
            "unit": "B/op",
            "extra": "244647 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume - allocs/op",
            "value": 376,
            "unit": "allocs/op",
            "extra": "244647 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "44274230+adrienaury@users.noreply.github.com",
            "name": "Adrien Aury",
            "username": "adrienaury"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "4d83dd2ef7ea93499c27f30100e66a1f7c3137c8",
          "message": "feat: add pprof flag (#284)",
          "timestamp": "2024-01-24T17:55:34+01:00",
          "tree_id": "de9f35bac56186643a23e68a7d396eff6573c605",
          "url": "https://github.com/CGI-FR/PIMO/commit/4d83dd2ef7ea93499c27f30100e66a1f7c3137c8"
        },
        "date": 1706115900820,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkPimoRun - ns/op",
            "value": 29242,
            "unit": "ns/op",
            "extra": "394168 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRun - B/op",
            "value": 18572,
            "unit": "B/op",
            "extra": "394168 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRun - allocs/op",
            "value": 196,
            "unit": "allocs/op",
            "extra": "394168 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge - ns/op",
            "value": 1761340,
            "unit": "ns/op",
            "extra": "6684 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge - B/op",
            "value": 685131,
            "unit": "B/op",
            "extra": "6684 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge - allocs/op",
            "value": 5937,
            "unit": "allocs/op",
            "extra": "6684 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration - ns/op",
            "value": 91700189,
            "unit": "ns/op",
            "extra": "435 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration - B/op",
            "value": 37490419,
            "unit": "B/op",
            "extra": "435 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration - allocs/op",
            "value": 598556,
            "unit": "allocs/op",
            "extra": "435 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume - ns/op",
            "value": 50886,
            "unit": "ns/op",
            "extra": "240774 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume - B/op",
            "value": 26091,
            "unit": "B/op",
            "extra": "240774 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume - allocs/op",
            "value": 376,
            "unit": "allocs/op",
            "extra": "240774 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "44274230+adrienaury@users.noreply.github.com",
            "name": "Adrien Aury",
            "username": "adrienaury"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "316a8c865a373ccc572177561809e780aa26a18d",
          "message": "docs: update changelog",
          "timestamp": "2024-01-24T17:57:52+01:00",
          "tree_id": "410a531ad666174c09617ddaaba9712b96ffd924",
          "url": "https://github.com/CGI-FR/PIMO/commit/316a8c865a373ccc572177561809e780aa26a18d"
        },
        "date": 1706116036188,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkPimoRun - ns/op",
            "value": 29271,
            "unit": "ns/op",
            "extra": "373699 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRun - B/op",
            "value": 18614,
            "unit": "B/op",
            "extra": "373699 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRun - allocs/op",
            "value": 196,
            "unit": "allocs/op",
            "extra": "373699 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge - ns/op",
            "value": 1751325,
            "unit": "ns/op",
            "extra": "6480 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge - B/op",
            "value": 685243,
            "unit": "B/op",
            "extra": "6480 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge - allocs/op",
            "value": 5938,
            "unit": "allocs/op",
            "extra": "6480 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration - ns/op",
            "value": 90777347,
            "unit": "ns/op",
            "extra": "429 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration - B/op",
            "value": 37026275,
            "unit": "B/op",
            "extra": "429 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration - allocs/op",
            "value": 591269,
            "unit": "allocs/op",
            "extra": "429 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume - ns/op",
            "value": 46003,
            "unit": "ns/op",
            "extra": "240121 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume - B/op",
            "value": 26100,
            "unit": "B/op",
            "extra": "240121 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume - allocs/op",
            "value": 376,
            "unit": "allocs/op",
            "extra": "240121 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "44274230+adrienaury@users.noreply.github.com",
            "name": "Adrien Aury",
            "username": "adrienaury"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "38d0158d66c33ae7298991721f1ed30e75bfbe2c",
          "message": "fix: memory leak with context logs (#286)\n\n* fix: memory leak with context logs\r\n\r\n* docs: fix versions in changelog",
          "timestamp": "2024-01-31T15:26:35+01:00",
          "tree_id": "28095c10b00800f4f7a741d5c1e5ce6a8124d4a2",
          "url": "https://github.com/CGI-FR/PIMO/commit/38d0158d66c33ae7298991721f1ed30e75bfbe2c"
        },
        "date": 1706711773569,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkPimoRun - ns/op",
            "value": 30008,
            "unit": "ns/op",
            "extra": "395979 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRun - B/op",
            "value": 18568,
            "unit": "B/op",
            "extra": "395979 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRun - allocs/op",
            "value": 196,
            "unit": "allocs/op",
            "extra": "395979 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge - ns/op",
            "value": 1789710,
            "unit": "ns/op",
            "extra": "6546 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge - B/op",
            "value": 685212,
            "unit": "B/op",
            "extra": "6546 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge - allocs/op",
            "value": 5938,
            "unit": "allocs/op",
            "extra": "6546 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration - ns/op",
            "value": 92229009,
            "unit": "ns/op",
            "extra": "430 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration - B/op",
            "value": 37101561,
            "unit": "B/op",
            "extra": "430 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration - allocs/op",
            "value": 592476,
            "unit": "allocs/op",
            "extra": "430 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume - ns/op",
            "value": 55685,
            "unit": "ns/op",
            "extra": "235893 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume - B/op",
            "value": 26158,
            "unit": "B/op",
            "extra": "235893 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume - allocs/op",
            "value": 376,
            "unit": "allocs/op",
            "extra": "235893 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "adrien.aury@cgi.com",
            "name": "aurya",
            "username": "adrienaury"
          },
          "committer": {
            "email": "adrien.aury@cgi.com",
            "name": "aurya",
            "username": "adrienaury"
          },
          "distinct": true,
          "id": "920a0ce71f05b7f8d4d7fa96ffebcbcfb8b74129",
          "message": "fix: memory leak with context logs",
          "timestamp": "2024-01-31T14:44:18Z",
          "tree_id": "07baccfbf41411692f966f32336f4a05cb8aa53a",
          "url": "https://github.com/CGI-FR/PIMO/commit/920a0ce71f05b7f8d4d7fa96ffebcbcfb8b74129"
        },
        "date": 1706712828919,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkPimoRun - ns/op",
            "value": 27280,
            "unit": "ns/op",
            "extra": "417188 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRun - B/op",
            "value": 17881,
            "unit": "B/op",
            "extra": "417188 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRun - allocs/op",
            "value": 196,
            "unit": "allocs/op",
            "extra": "417188 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge - ns/op",
            "value": 1745073,
            "unit": "ns/op",
            "extra": "6759 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge - B/op",
            "value": 682505,
            "unit": "B/op",
            "extra": "6759 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge - allocs/op",
            "value": 5938,
            "unit": "allocs/op",
            "extra": "6759 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration - ns/op",
            "value": 92371239,
            "unit": "ns/op",
            "extra": "436 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration - B/op",
            "value": 37564939,
            "unit": "B/op",
            "extra": "436 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration - allocs/op",
            "value": 599763,
            "unit": "allocs/op",
            "extra": "436 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume - ns/op",
            "value": 46730,
            "unit": "ns/op",
            "extra": "241803 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume - B/op",
            "value": 26077,
            "unit": "B/op",
            "extra": "241803 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume - allocs/op",
            "value": 376,
            "unit": "allocs/op",
            "extra": "241803 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "youen.peron@cgi.com",
            "name": "Youen Péron",
            "username": "youen"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "c9745fc6f46df59d2b27c0ce59e63dd5bb78752b",
          "message": "fix: load data for unique cache (#290)\n\n* fix: load data for unique cache\r\n\r\n* fix venom test",
          "timestamp": "2024-03-22T11:59:25+01:00",
          "tree_id": "df89e13805f951de706a4016689a933587f5f0e5",
          "url": "https://github.com/CGI-FR/PIMO/commit/c9745fc6f46df59d2b27c0ce59e63dd5bb78752b"
        },
        "date": 1711105743004,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkPimoRun",
            "value": 27507,
            "unit": "ns/op\t   17882 B/op\t     196 allocs/op",
            "extra": "412706 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRun - ns/op",
            "value": 27507,
            "unit": "ns/op",
            "extra": "412706 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRun - B/op",
            "value": 17882,
            "unit": "B/op",
            "extra": "412706 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRun - allocs/op",
            "value": 196,
            "unit": "allocs/op",
            "extra": "412706 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge",
            "value": 1770099,
            "unit": "ns/op\t  682398 B/op\t    5937 allocs/op",
            "extra": "6409 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge - ns/op",
            "value": 1770099,
            "unit": "ns/op",
            "extra": "6409 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge - B/op",
            "value": 682398,
            "unit": "B/op",
            "extra": "6409 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge - allocs/op",
            "value": 5937,
            "unit": "allocs/op",
            "extra": "6409 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration",
            "value": 90559536,
            "unit": "ns/op\t36325785 B/op\t  580342 allocs/op",
            "extra": "420 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration - ns/op",
            "value": 90559536,
            "unit": "ns/op",
            "extra": "420 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration - B/op",
            "value": 36325785,
            "unit": "B/op",
            "extra": "420 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration - allocs/op",
            "value": 580342,
            "unit": "allocs/op",
            "extra": "420 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume",
            "value": 50090,
            "unit": "ns/op\t   26107 B/op\t     376 allocs/op",
            "extra": "239638 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume - ns/op",
            "value": 50090,
            "unit": "ns/op",
            "extra": "239638 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume - B/op",
            "value": 26107,
            "unit": "B/op",
            "extra": "239638 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume - allocs/op",
            "value": 376,
            "unit": "allocs/op",
            "extra": "239638 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "7206233ec43499e759edab3481636b730aa67f19",
          "message": "chore(deps): bump webpack-dev-middleware in /web/play (#291)\n\nBumps [webpack-dev-middleware](https://github.com/webpack/webpack-dev-middleware) from 5.3.3 to 5.3.4.\r\n- [Release notes](https://github.com/webpack/webpack-dev-middleware/releases)\r\n- [Changelog](https://github.com/webpack/webpack-dev-middleware/blob/v5.3.4/CHANGELOG.md)\r\n- [Commits](https://github.com/webpack/webpack-dev-middleware/compare/v5.3.3...v5.3.4)\r\n\r\n---\r\nupdated-dependencies:\r\n- dependency-name: webpack-dev-middleware\r\n  dependency-type: indirect\r\n...\r\n\r\nSigned-off-by: dependabot[bot] <support@github.com>\r\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2024-03-28T08:54:30+01:00",
          "tree_id": "02eeb46a6ef0e4b59a79ac8e9c9823437c38e712",
          "url": "https://github.com/CGI-FR/PIMO/commit/7206233ec43499e759edab3481636b730aa67f19"
        },
        "date": 1711613035172,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkPimoRun",
            "value": 29149,
            "unit": "ns/op\t   17880 B/op\t     196 allocs/op",
            "extra": "422808 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRun - ns/op",
            "value": 29149,
            "unit": "ns/op",
            "extra": "422808 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRun - B/op",
            "value": 17880,
            "unit": "B/op",
            "extra": "422808 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRun - allocs/op",
            "value": 196,
            "unit": "allocs/op",
            "extra": "422808 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge",
            "value": 1752125,
            "unit": "ns/op\t  682453 B/op\t    5937 allocs/op",
            "extra": "6465 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge - ns/op",
            "value": 1752125,
            "unit": "ns/op",
            "extra": "6465 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge - B/op",
            "value": 682453,
            "unit": "B/op",
            "extra": "6465 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge - allocs/op",
            "value": 5937,
            "unit": "allocs/op",
            "extra": "6465 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration",
            "value": 90545953,
            "unit": "ns/op\t36482474 B/op\t  582768 allocs/op",
            "extra": "422 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration - ns/op",
            "value": 90545953,
            "unit": "ns/op",
            "extra": "422 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration - B/op",
            "value": 36482474,
            "unit": "B/op",
            "extra": "422 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration - allocs/op",
            "value": 582768,
            "unit": "allocs/op",
            "extra": "422 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume",
            "value": 47762,
            "unit": "ns/op\t   25955 B/op\t     376 allocs/op",
            "extra": "259586 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume - ns/op",
            "value": 47762,
            "unit": "ns/op",
            "extra": "259586 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume - B/op",
            "value": 25955,
            "unit": "B/op",
            "extra": "259586 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume - allocs/op",
            "value": 376,
            "unit": "allocs/op",
            "extra": "259586 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "44274230+adrienaury@users.noreply.github.com",
            "name": "Adrien Aury",
            "username": "adrienaury"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "1b6d7f6574d6083917020360ab5580ff3f4cfd47",
          "message": "feat: timeline mask (#293)\n\n* feat: wip! add axis package for timeline generation\r\n\r\n* style: lint\r\n\r\n* feat(timeline): wip! update masking model\r\n\r\n* feat(timeline): wip! activate mask\r\n\r\n* feat(timeline): wip! generate valid dates\r\n\r\n* style: lint\r\n\r\n* feat(timeline): add constraints\r\n\r\n* feat(timeline): update json schema\r\n\r\n* chore: update docker-compose commands\r\n\r\n* feat(timeline): add error handling\r\n\r\n* feat(timeline): set max retry + onError reject or nullify\r\n\r\n* docs(timeline): update changelog\r\n\r\n* feat(timeline): default value\r\n\r\n* feat(timeline): fix unit test\r\n\r\n* test(timeline): add venom tests\r\n\r\n* docs(timeline): update readme\r\n\r\n* docs(timeline): fix readme\r\n\r\n* fix(timeline): nil pointer exception\r\n\r\n* fix(timeline): nil pointer exception\r\n\r\n* docs(timeline): fix bullet alignment",
          "timestamp": "2024-04-05T18:50:42+02:00",
          "tree_id": "d9ff0ef792d552d8107d80a0ec325591008a71cd",
          "url": "https://github.com/CGI-FR/PIMO/commit/1b6d7f6574d6083917020360ab5580ff3f4cfd47"
        },
        "date": 1712336405452,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkPimoRun",
            "value": 29425,
            "unit": "ns/op\t   17875 B/op\t     196 allocs/op",
            "extra": "359166 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRun - ns/op",
            "value": 29425,
            "unit": "ns/op",
            "extra": "359166 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRun - B/op",
            "value": 17875,
            "unit": "B/op",
            "extra": "359166 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRun - allocs/op",
            "value": 196,
            "unit": "allocs/op",
            "extra": "359166 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge",
            "value": 1811405,
            "unit": "ns/op\t  682454 B/op\t    5938 allocs/op",
            "extra": "6508 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge - ns/op",
            "value": 1811405,
            "unit": "ns/op",
            "extra": "6508 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge - B/op",
            "value": 682454,
            "unit": "B/op",
            "extra": "6508 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge - allocs/op",
            "value": 5938,
            "unit": "allocs/op",
            "extra": "6508 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration",
            "value": 93838735,
            "unit": "ns/op\t37411314 B/op\t  597335 allocs/op",
            "extra": "434 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration - ns/op",
            "value": 93838735,
            "unit": "ns/op",
            "extra": "434 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration - B/op",
            "value": 37411314,
            "unit": "B/op",
            "extra": "434 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration - allocs/op",
            "value": 597335,
            "unit": "allocs/op",
            "extra": "434 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume",
            "value": 45912,
            "unit": "ns/op\t   25958 B/op\t     376 allocs/op",
            "extra": "259371 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume - ns/op",
            "value": 45912,
            "unit": "ns/op",
            "extra": "259371 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume - B/op",
            "value": 25958,
            "unit": "B/op",
            "extra": "259371 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume - allocs/op",
            "value": 376,
            "unit": "allocs/op",
            "extra": "259371 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "44274230+adrienaury@users.noreply.github.com",
            "name": "Adrien Aury",
            "username": "adrienaury"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "9317083d208cb07ca4ba21ecbee8de056a3a3418",
          "message": "feat(timeline): add initial state setup (#295)\n\n* feat(timeline): add initial state setup\r\n\r\n* feat(timeline): add venom test",
          "timestamp": "2024-04-10T16:42:44+02:00",
          "tree_id": "406f81ca73932162dd3a0555e87054d9f440b80d",
          "url": "https://github.com/CGI-FR/PIMO/commit/9317083d208cb07ca4ba21ecbee8de056a3a3418"
        },
        "date": 1712760730284,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkPimoRun",
            "value": 29051,
            "unit": "ns/op\t   17887 B/op\t     196 allocs/op",
            "extra": "390508 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRun - ns/op",
            "value": 29051,
            "unit": "ns/op",
            "extra": "390508 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRun - B/op",
            "value": 17887,
            "unit": "B/op",
            "extra": "390508 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRun - allocs/op",
            "value": 196,
            "unit": "allocs/op",
            "extra": "390508 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge",
            "value": 1772630,
            "unit": "ns/op\t  682439 B/op\t    5937 allocs/op",
            "extra": "6579 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge - ns/op",
            "value": 1772630,
            "unit": "ns/op",
            "extra": "6579 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge - B/op",
            "value": 682439,
            "unit": "B/op",
            "extra": "6579 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge - allocs/op",
            "value": 5937,
            "unit": "allocs/op",
            "extra": "6579 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration",
            "value": 92066870,
            "unit": "ns/op\t38255255 B/op\t  610692 allocs/op",
            "extra": "445 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration - ns/op",
            "value": 92066870,
            "unit": "ns/op",
            "extra": "445 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration - B/op",
            "value": 38255255,
            "unit": "B/op",
            "extra": "445 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration - allocs/op",
            "value": 610692,
            "unit": "allocs/op",
            "extra": "445 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume",
            "value": 53404,
            "unit": "ns/op\t   26140 B/op\t     376 allocs/op",
            "extra": "237256 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume - ns/op",
            "value": 53404,
            "unit": "ns/op",
            "extra": "237256 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume - B/op",
            "value": 26140,
            "unit": "B/op",
            "extra": "237256 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume - allocs/op",
            "value": 376,
            "unit": "allocs/op",
            "extra": "237256 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "44274230+adrienaury@users.noreply.github.com",
            "name": "Adrien Aury",
            "username": "adrienaury"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "6832685a7f65a8ebee7772ee0a9c66ea376cdaf3",
          "message": "feat(timeline): epsilon parameter (#296)\n\n* chore: update build.yml\r\n\r\n* feat(timeline): add epsilon parameter\r\n\r\n* feat(timeline): add local epsilon parameter",
          "timestamp": "2024-04-11T10:15:25+02:00",
          "tree_id": "2d005bb98d2641624463057618d4597036ac3ab2",
          "url": "https://github.com/CGI-FR/PIMO/commit/6832685a7f65a8ebee7772ee0a9c66ea376cdaf3"
        },
        "date": 1712823891012,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkPimoRun",
            "value": 29193,
            "unit": "ns/op\t   17891 B/op\t     196 allocs/op",
            "extra": "374750 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRun - ns/op",
            "value": 29193,
            "unit": "ns/op",
            "extra": "374750 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRun - B/op",
            "value": 17891,
            "unit": "B/op",
            "extra": "374750 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRun - allocs/op",
            "value": 196,
            "unit": "allocs/op",
            "extra": "374750 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge",
            "value": 1798349,
            "unit": "ns/op\t  682453 B/op\t    5937 allocs/op",
            "extra": "6398 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge - ns/op",
            "value": 1798349,
            "unit": "ns/op",
            "extra": "6398 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge - B/op",
            "value": 682453,
            "unit": "B/op",
            "extra": "6398 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge - allocs/op",
            "value": 5937,
            "unit": "allocs/op",
            "extra": "6398 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration",
            "value": 91000170,
            "unit": "ns/op\t37023685 B/op\t  591259 allocs/op",
            "extra": "429 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration - ns/op",
            "value": 91000170,
            "unit": "ns/op",
            "extra": "429 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration - B/op",
            "value": 37023685,
            "unit": "B/op",
            "extra": "429 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration - allocs/op",
            "value": 591259,
            "unit": "allocs/op",
            "extra": "429 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume",
            "value": 49757,
            "unit": "ns/op\t   26090 B/op\t     376 allocs/op",
            "extra": "240876 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume - ns/op",
            "value": 49757,
            "unit": "ns/op",
            "extra": "240876 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume - B/op",
            "value": 26090,
            "unit": "B/op",
            "extra": "240876 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume - allocs/op",
            "value": 376,
            "unit": "allocs/op",
            "extra": "240876 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "44274230+adrienaury@users.noreply.github.com",
            "name": "Adrien Aury",
            "username": "adrienaury"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "263dd76220719948daa9558b4bc317cfcb63e206",
          "message": "fix(timeline): panic when min and max equals (#297)\n\n* fix(timeline): panic when min and max equals\r\n\r\n* perf: improve switch case",
          "timestamp": "2024-04-11T16:44:41+02:00",
          "tree_id": "1df8f809393436a3cb20e44f38de8c14c37cdeff",
          "url": "https://github.com/CGI-FR/PIMO/commit/263dd76220719948daa9558b4bc317cfcb63e206"
        },
        "date": 1712847283290,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkPimoRun",
            "value": 37747,
            "unit": "ns/op\t   17886 B/op\t     195 allocs/op",
            "extra": "314994 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRun - ns/op",
            "value": 37747,
            "unit": "ns/op",
            "extra": "314994 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRun - B/op",
            "value": 17886,
            "unit": "B/op",
            "extra": "314994 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRun - allocs/op",
            "value": 195,
            "unit": "allocs/op",
            "extra": "314994 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge",
            "value": 2059113,
            "unit": "ns/op\t  682440 B/op\t    5938 allocs/op",
            "extra": "6202 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge - ns/op",
            "value": 2059113,
            "unit": "ns/op",
            "extra": "6202 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge - B/op",
            "value": 682440,
            "unit": "B/op",
            "extra": "6202 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge - allocs/op",
            "value": 5938,
            "unit": "allocs/op",
            "extra": "6202 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration",
            "value": 99528791,
            "unit": "ns/op\t30734688 B/op\t  492966 allocs/op",
            "extra": "348 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration - ns/op",
            "value": 99528791,
            "unit": "ns/op",
            "extra": "348 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration - B/op",
            "value": 30734688,
            "unit": "B/op",
            "extra": "348 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration - allocs/op",
            "value": 492966,
            "unit": "allocs/op",
            "extra": "348 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume",
            "value": 62030,
            "unit": "ns/op\t   25937 B/op\t     376 allocs/op",
            "extra": "208023 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume - ns/op",
            "value": 62030,
            "unit": "ns/op",
            "extra": "208023 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume - B/op",
            "value": 25937,
            "unit": "B/op",
            "extra": "208023 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume - allocs/op",
            "value": 376,
            "unit": "allocs/op",
            "extra": "208023 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "f43aa16dbb33404fd02e99bb39d209199aed3b66",
          "message": "chore(deps): bump github.com/rs/zerolog from 1.31.0 to 1.32.0 (#288)\n\nBumps [github.com/rs/zerolog](https://github.com/rs/zerolog) from 1.31.0 to 1.32.0.\r\n- [Release notes](https://github.com/rs/zerolog/releases)\r\n- [Commits](https://github.com/rs/zerolog/compare/v1.31.0...v1.32.0)\r\n\r\n---\r\nupdated-dependencies:\r\n- dependency-name: github.com/rs/zerolog\r\n  dependency-type: direct:production\r\n  update-type: version-update:semver-minor\r\n...\r\n\r\nSigned-off-by: dependabot[bot] <support@github.com>\r\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2024-04-11T16:59:45+02:00",
          "tree_id": "5765f939f5d413b947e40547cd7fd7d10914fc86",
          "url": "https://github.com/CGI-FR/PIMO/commit/f43aa16dbb33404fd02e99bb39d209199aed3b66"
        },
        "date": 1712848156013,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkPimoRun",
            "value": 27597,
            "unit": "ns/op\t   17881 B/op\t     196 allocs/op",
            "extra": "418039 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRun - ns/op",
            "value": 27597,
            "unit": "ns/op",
            "extra": "418039 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRun - B/op",
            "value": 17881,
            "unit": "B/op",
            "extra": "418039 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRun - allocs/op",
            "value": 196,
            "unit": "allocs/op",
            "extra": "418039 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge",
            "value": 1769114,
            "unit": "ns/op\t  682436 B/op\t    5937 allocs/op",
            "extra": "6481 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge - ns/op",
            "value": 1769114,
            "unit": "ns/op",
            "extra": "6481 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge - B/op",
            "value": 682436,
            "unit": "B/op",
            "extra": "6481 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge - allocs/op",
            "value": 5937,
            "unit": "allocs/op",
            "extra": "6481 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration",
            "value": 91711120,
            "unit": "ns/op\t37717800 B/op\t  602188 allocs/op",
            "extra": "438 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration - ns/op",
            "value": 91711120,
            "unit": "ns/op",
            "extra": "438 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration - B/op",
            "value": 37717800,
            "unit": "B/op",
            "extra": "438 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration - allocs/op",
            "value": 602188,
            "unit": "allocs/op",
            "extra": "438 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume",
            "value": 49808,
            "unit": "ns/op\t   26156 B/op\t     376 allocs/op",
            "extra": "236120 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume - ns/op",
            "value": 49808,
            "unit": "ns/op",
            "extra": "236120 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume - B/op",
            "value": 26156,
            "unit": "B/op",
            "extra": "236120 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume - allocs/op",
            "value": 376,
            "unit": "allocs/op",
            "extra": "236120 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "bde3d2eb6b031781f9c4447ecefd1b45a102d179",
          "message": "chore(deps): bump github.com/goccy/go-yaml from 1.11.2 to 1.11.3 (#285)\n\nBumps [github.com/goccy/go-yaml](https://github.com/goccy/go-yaml) from 1.11.2 to 1.11.3.\r\n- [Release notes](https://github.com/goccy/go-yaml/releases)\r\n- [Changelog](https://github.com/goccy/go-yaml/blob/master/CHANGELOG.md)\r\n- [Commits](https://github.com/goccy/go-yaml/compare/v1.11.2...v1.11.3)\r\n\r\n---\r\nupdated-dependencies:\r\n- dependency-name: github.com/goccy/go-yaml\r\n  dependency-type: direct:production\r\n  update-type: version-update:semver-patch\r\n...\r\n\r\nSigned-off-by: dependabot[bot] <support@github.com>\r\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2024-04-11T17:10:56+02:00",
          "tree_id": "6af3fb16bd01b92b12a89ba75254bd913c7776f7",
          "url": "https://github.com/CGI-FR/PIMO/commit/bde3d2eb6b031781f9c4447ecefd1b45a102d179"
        },
        "date": 1712848822940,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkPimoRun",
            "value": 28637,
            "unit": "ns/op\t   17875 B/op\t     196 allocs/op",
            "extra": "360169 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRun - ns/op",
            "value": 28637,
            "unit": "ns/op",
            "extra": "360169 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRun - B/op",
            "value": 17875,
            "unit": "B/op",
            "extra": "360169 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRun - allocs/op",
            "value": 196,
            "unit": "allocs/op",
            "extra": "360169 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge",
            "value": 1778149,
            "unit": "ns/op\t  682414 B/op\t    5937 allocs/op",
            "extra": "6512 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge - ns/op",
            "value": 1778149,
            "unit": "ns/op",
            "extra": "6512 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge - B/op",
            "value": 682414,
            "unit": "B/op",
            "extra": "6512 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge - allocs/op",
            "value": 5937,
            "unit": "allocs/op",
            "extra": "6512 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration",
            "value": 92933553,
            "unit": "ns/op\t38253224 B/op\t  610682 allocs/op",
            "extra": "445 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration - ns/op",
            "value": 92933553,
            "unit": "ns/op",
            "extra": "445 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration - B/op",
            "value": 38253224,
            "unit": "B/op",
            "extra": "445 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration - allocs/op",
            "value": 610682,
            "unit": "allocs/op",
            "extra": "445 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume",
            "value": 51984,
            "unit": "ns/op\t   26159 B/op\t     376 allocs/op",
            "extra": "235801 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume - ns/op",
            "value": 51984,
            "unit": "ns/op",
            "extra": "235801 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume - B/op",
            "value": 26159,
            "unit": "B/op",
            "extra": "235801 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume - allocs/op",
            "value": 376,
            "unit": "allocs/op",
            "extra": "235801 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "88480be7a2d2a366084b3f245e0501c34131b33a",
          "message": "chore(deps): bump github.com/spf13/cast from 1.5.1 to 1.6.0 (#277)\n\nBumps [github.com/spf13/cast](https://github.com/spf13/cast) from 1.5.1 to 1.6.0.\r\n- [Release notes](https://github.com/spf13/cast/releases)\r\n- [Commits](https://github.com/spf13/cast/compare/v1.5.1...v1.6.0)\r\n\r\n---\r\nupdated-dependencies:\r\n- dependency-name: github.com/spf13/cast\r\n  dependency-type: direct:production\r\n  update-type: version-update:semver-minor\r\n...\r\n\r\nSigned-off-by: dependabot[bot] <support@github.com>\r\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2024-04-11T17:21:26+02:00",
          "tree_id": "24985d75cc16933cec6b46b4381dabf273433ec2",
          "url": "https://github.com/CGI-FR/PIMO/commit/88480be7a2d2a366084b3f245e0501c34131b33a"
        },
        "date": 1712849446995,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkPimoRun",
            "value": 29408,
            "unit": "ns/op\t   17887 B/op\t     196 allocs/op",
            "extra": "392319 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRun - ns/op",
            "value": 29408,
            "unit": "ns/op",
            "extra": "392319 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRun - B/op",
            "value": 17887,
            "unit": "B/op",
            "extra": "392319 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRun - allocs/op",
            "value": 196,
            "unit": "allocs/op",
            "extra": "392319 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge",
            "value": 1789018,
            "unit": "ns/op\t  682432 B/op\t    5938 allocs/op",
            "extra": "6493 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge - ns/op",
            "value": 1789018,
            "unit": "ns/op",
            "extra": "6493 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge - B/op",
            "value": 682432,
            "unit": "B/op",
            "extra": "6493 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge - allocs/op",
            "value": 5938,
            "unit": "allocs/op",
            "extra": "6493 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration",
            "value": 91580810,
            "unit": "ns/op\t37489505 B/op\t  598552 allocs/op",
            "extra": "435 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration - ns/op",
            "value": 91580810,
            "unit": "ns/op",
            "extra": "435 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration - B/op",
            "value": 37489505,
            "unit": "B/op",
            "extra": "435 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration - allocs/op",
            "value": 598552,
            "unit": "allocs/op",
            "extra": "435 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume",
            "value": 49803,
            "unit": "ns/op\t   25938 B/op\t     376 allocs/op",
            "extra": "252667 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume - ns/op",
            "value": 49803,
            "unit": "ns/op",
            "extra": "252667 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume - B/op",
            "value": 25938,
            "unit": "B/op",
            "extra": "252667 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume - allocs/op",
            "value": 376,
            "unit": "allocs/op",
            "extra": "252667 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "23cb6b62615957833abc6bb90f4c1a46956b8d85",
          "message": "chore(deps): bump github.com/stretchr/testify from 1.8.4 to 1.9.0 (#289)\n\nBumps [github.com/stretchr/testify](https://github.com/stretchr/testify) from 1.8.4 to 1.9.0.\r\n- [Release notes](https://github.com/stretchr/testify/releases)\r\n- [Commits](https://github.com/stretchr/testify/compare/v1.8.4...v1.9.0)\r\n\r\n---\r\nupdated-dependencies:\r\n- dependency-name: github.com/stretchr/testify\r\n  dependency-type: direct:production\r\n  update-type: version-update:semver-minor\r\n...\r\n\r\nSigned-off-by: dependabot[bot] <support@github.com>\r\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2024-04-11T17:38:32+02:00",
          "tree_id": "dbdf98390391e7103b82e5b411794450a9b2c29c",
          "url": "https://github.com/CGI-FR/PIMO/commit/23cb6b62615957833abc6bb90f4c1a46956b8d85"
        },
        "date": 1712850477470,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkPimoRun",
            "value": 29026,
            "unit": "ns/op\t   17876 B/op\t     196 allocs/op",
            "extra": "355627 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRun - ns/op",
            "value": 29026,
            "unit": "ns/op",
            "extra": "355627 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRun - B/op",
            "value": 17876,
            "unit": "B/op",
            "extra": "355627 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRun - allocs/op",
            "value": 196,
            "unit": "allocs/op",
            "extra": "355627 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge",
            "value": 1767963,
            "unit": "ns/op\t  682482 B/op\t    5938 allocs/op",
            "extra": "6571 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge - ns/op",
            "value": 1767963,
            "unit": "ns/op",
            "extra": "6571 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge - B/op",
            "value": 682482,
            "unit": "B/op",
            "extra": "6571 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge - allocs/op",
            "value": 5938,
            "unit": "allocs/op",
            "extra": "6571 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration",
            "value": 90846366,
            "unit": "ns/op\t37334359 B/op\t  596120 allocs/op",
            "extra": "433 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration - ns/op",
            "value": 90846366,
            "unit": "ns/op",
            "extra": "433 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration - B/op",
            "value": 37334359,
            "unit": "B/op",
            "extra": "433 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration - allocs/op",
            "value": 596120,
            "unit": "allocs/op",
            "extra": "433 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume",
            "value": 50033,
            "unit": "ns/op\t   25947 B/op\t     376 allocs/op",
            "extra": "260241 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume - ns/op",
            "value": 50033,
            "unit": "ns/op",
            "extra": "260241 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume - B/op",
            "value": 25947,
            "unit": "B/op",
            "extra": "260241 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume - allocs/op",
            "value": 376,
            "unit": "allocs/op",
            "extra": "260241 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "44274230+adrienaury@users.noreply.github.com",
            "name": "Adrien Aury",
            "username": "adrienaury"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "2f6a98125d775be9dc4f4c4c94f122fd9074bdc0",
          "message": "docs: update contributors",
          "timestamp": "2024-06-19T11:00:43+02:00",
          "tree_id": "e0141b711b859996cc7cf3fd17ae223575658d7d",
          "url": "https://github.com/CGI-FR/PIMO/commit/2f6a98125d775be9dc4f4c4c94f122fd9074bdc0"
        },
        "date": 1718788207560,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkPimoRun",
            "value": 29609,
            "unit": "ns/op\t   17893 B/op\t     196 allocs/op",
            "extra": "364968 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRun - ns/op",
            "value": 29609,
            "unit": "ns/op",
            "extra": "364968 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRun - B/op",
            "value": 17893,
            "unit": "B/op",
            "extra": "364968 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRun - allocs/op",
            "value": 196,
            "unit": "allocs/op",
            "extra": "364968 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge",
            "value": 1800502,
            "unit": "ns/op\t  682415 B/op\t    5938 allocs/op",
            "extra": "6302 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge - ns/op",
            "value": 1800502,
            "unit": "ns/op",
            "extra": "6302 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge - B/op",
            "value": 682415,
            "unit": "B/op",
            "extra": "6302 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge - allocs/op",
            "value": 5938,
            "unit": "allocs/op",
            "extra": "6302 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration",
            "value": 92664826,
            "unit": "ns/op\t37412832 B/op\t  597341 allocs/op",
            "extra": "434 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration - ns/op",
            "value": 92664826,
            "unit": "ns/op",
            "extra": "434 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration - B/op",
            "value": 37412832,
            "unit": "B/op",
            "extra": "434 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration - allocs/op",
            "value": 597341,
            "unit": "allocs/op",
            "extra": "434 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume",
            "value": 48844,
            "unit": "ns/op\t   26181 B/op\t     376 allocs/op",
            "extra": "234286 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume - ns/op",
            "value": 48844,
            "unit": "ns/op",
            "extra": "234286 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume - B/op",
            "value": 26181,
            "unit": "B/op",
            "extra": "234286 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume - allocs/op",
            "value": 376,
            "unit": "allocs/op",
            "extra": "234286 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "44274230+adrienaury@users.noreply.github.com",
            "name": "Adrien Aury",
            "username": "adrienaury"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "eaa467e10c5220206a12ddb4e3b4235dff8e70bc",
          "message": "feat(ff1): preserve domain (#307)\n\n* feat(ff1): change ff1 preserve schema\r\n\r\n* feat(ff1): preserve domain\r\n\r\n* feat: ff1 template func v3\r\n\r\n* feat: update ff1 test suite\r\n\r\n* style: lint",
          "timestamp": "2024-07-15T11:09:01+02:00",
          "tree_id": "a21d03f62d15b8ad3dd73a14a1e61d0f24c80bca",
          "url": "https://github.com/CGI-FR/PIMO/commit/eaa467e10c5220206a12ddb4e3b4235dff8e70bc"
        },
        "date": 1721035113602,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkPimoRun",
            "value": 27111,
            "unit": "ns/op\t   17881 B/op\t     196 allocs/op",
            "extra": "419166 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRun - ns/op",
            "value": 27111,
            "unit": "ns/op",
            "extra": "419166 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRun - B/op",
            "value": 17881,
            "unit": "B/op",
            "extra": "419166 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRun - allocs/op",
            "value": 196,
            "unit": "allocs/op",
            "extra": "419166 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge",
            "value": 1772361,
            "unit": "ns/op\t  682440 B/op\t    5938 allocs/op",
            "extra": "6490 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge - ns/op",
            "value": 1772361,
            "unit": "ns/op",
            "extra": "6490 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge - B/op",
            "value": 682440,
            "unit": "B/op",
            "extra": "6490 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge - allocs/op",
            "value": 5938,
            "unit": "allocs/op",
            "extra": "6490 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration",
            "value": 92893122,
            "unit": "ns/op\t37795360 B/op\t  603404 allocs/op",
            "extra": "439 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration - ns/op",
            "value": 92893122,
            "unit": "ns/op",
            "extra": "439 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration - B/op",
            "value": 37795360,
            "unit": "B/op",
            "extra": "439 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration - allocs/op",
            "value": 603404,
            "unit": "allocs/op",
            "extra": "439 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume",
            "value": 49320,
            "unit": "ns/op\t   25938 B/op\t     376 allocs/op",
            "extra": "261034 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume - ns/op",
            "value": 49320,
            "unit": "ns/op",
            "extra": "261034 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume - B/op",
            "value": 25938,
            "unit": "B/op",
            "extra": "261034 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume - allocs/op",
            "value": 376,
            "unit": "allocs/op",
            "extra": "261034 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "44274230+adrienaury@users.noreply.github.com",
            "name": "Adrien Aury",
            "username": "adrienaury"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "ba26af16107c692f28e4e163e3ec11e465527e04",
          "message": "feat(ff1): log field value as WARN when an error is catched by onError (#308)",
          "timestamp": "2024-07-15T11:39:58+02:00",
          "tree_id": "0b8f70874457c8a2328d7928190fee4224a8b9a0",
          "url": "https://github.com/CGI-FR/PIMO/commit/ba26af16107c692f28e4e163e3ec11e465527e04"
        },
        "date": 1721036953394,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkPimoRun",
            "value": 28243,
            "unit": "ns/op\t   17890 B/op\t     196 allocs/op",
            "extra": "376164 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRun - ns/op",
            "value": 28243,
            "unit": "ns/op",
            "extra": "376164 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRun - B/op",
            "value": 17890,
            "unit": "B/op",
            "extra": "376164 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRun - allocs/op",
            "value": 196,
            "unit": "allocs/op",
            "extra": "376164 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge",
            "value": 1776143,
            "unit": "ns/op\t  682440 B/op\t    5937 allocs/op",
            "extra": "6482 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge - ns/op",
            "value": 1776143,
            "unit": "ns/op",
            "extra": "6482 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge - B/op",
            "value": 682440,
            "unit": "B/op",
            "extra": "6482 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge - allocs/op",
            "value": 5937,
            "unit": "allocs/op",
            "extra": "6482 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration",
            "value": 93369971,
            "unit": "ns/op\t38177288 B/op\t  609470 allocs/op",
            "extra": "444 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration - ns/op",
            "value": 93369971,
            "unit": "ns/op",
            "extra": "444 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration - B/op",
            "value": 38177288,
            "unit": "B/op",
            "extra": "444 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration - allocs/op",
            "value": 609470,
            "unit": "allocs/op",
            "extra": "444 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume",
            "value": 52581,
            "unit": "ns/op\t   26050 B/op\t     376 allocs/op",
            "extra": "227952 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume - ns/op",
            "value": 52581,
            "unit": "ns/op",
            "extra": "227952 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume - B/op",
            "value": 26050,
            "unit": "B/op",
            "extra": "227952 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume - allocs/op",
            "value": 376,
            "unit": "allocs/op",
            "extra": "227952 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "44274230+adrienaury@users.noreply.github.com",
            "name": "Adrien Aury",
            "username": "adrienaury"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "b09bc9aa48ab238c4165d01e30b59a76c01822d9",
          "message": "feat: generate id sequence (#309)\n\n* feat(sequence): update masking model\r\n\r\n* feat(sequence): implement masking\r\n\r\n* test(sequence): add test and docs\r\n\r\n* style(sequence): lint",
          "timestamp": "2024-07-15T13:36:02+02:00",
          "tree_id": "52552d8b01d5ef486bd90ccaf8b499667f45cff1",
          "url": "https://github.com/CGI-FR/PIMO/commit/b09bc9aa48ab238c4165d01e30b59a76c01822d9"
        },
        "date": 1721043926658,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkPimoRun",
            "value": 27524,
            "unit": "ns/op\t   17881 B/op\t     196 allocs/op",
            "extra": "417927 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRun - ns/op",
            "value": 27524,
            "unit": "ns/op",
            "extra": "417927 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRun - B/op",
            "value": 17881,
            "unit": "B/op",
            "extra": "417927 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRun - allocs/op",
            "value": 196,
            "unit": "allocs/op",
            "extra": "417927 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge",
            "value": 1764422,
            "unit": "ns/op\t  682472 B/op\t    5938 allocs/op",
            "extra": "6428 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge - ns/op",
            "value": 1764422,
            "unit": "ns/op",
            "extra": "6428 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge - B/op",
            "value": 682472,
            "unit": "B/op",
            "extra": "6428 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge - allocs/op",
            "value": 5938,
            "unit": "allocs/op",
            "extra": "6428 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration",
            "value": 93186905,
            "unit": "ns/op\t38641881 B/op\t  616750 allocs/op",
            "extra": "450 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration - ns/op",
            "value": 93186905,
            "unit": "ns/op",
            "extra": "450 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration - B/op",
            "value": 38641881,
            "unit": "B/op",
            "extra": "450 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration - allocs/op",
            "value": 616750,
            "unit": "allocs/op",
            "extra": "450 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume",
            "value": 52564,
            "unit": "ns/op\t   26014 B/op\t     376 allocs/op",
            "extra": "246620 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume - ns/op",
            "value": 52564,
            "unit": "ns/op",
            "extra": "246620 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume - B/op",
            "value": 26014,
            "unit": "B/op",
            "extra": "246620 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume - allocs/op",
            "value": 376,
            "unit": "allocs/op",
            "extra": "246620 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "44274230+adrienaury@users.noreply.github.com",
            "name": "Adrien Aury",
            "username": "adrienaury"
          },
          "committer": {
            "email": "44274230+adrienaury@users.noreply.github.com",
            "name": "Adrien Aury",
            "username": "adrienaury"
          },
          "distinct": true,
          "id": "4284f2aaeed5b4d41c5599811bb957fecfde421f",
          "message": "fix: MaskSequence template function signature",
          "timestamp": "2024-07-15T12:48:29Z",
          "tree_id": "c86fce3da1a4e649189d70e8190b6ef7a1d92d47",
          "url": "https://github.com/CGI-FR/PIMO/commit/4284f2aaeed5b4d41c5599811bb957fecfde421f"
        },
        "date": 1721048295276,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkPimoRun",
            "value": 27697,
            "unit": "ns/op\t   17884 B/op\t     196 allocs/op",
            "extra": "402642 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRun - ns/op",
            "value": 27697,
            "unit": "ns/op",
            "extra": "402642 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRun - B/op",
            "value": 17884,
            "unit": "B/op",
            "extra": "402642 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRun - allocs/op",
            "value": 196,
            "unit": "allocs/op",
            "extra": "402642 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge",
            "value": 1877782,
            "unit": "ns/op\t  682376 B/op\t    5937 allocs/op",
            "extra": "5782 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge - ns/op",
            "value": 1877782,
            "unit": "ns/op",
            "extra": "5782 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge - B/op",
            "value": 682376,
            "unit": "B/op",
            "extra": "5782 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge - allocs/op",
            "value": 5937,
            "unit": "allocs/op",
            "extra": "5782 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration",
            "value": 89625429,
            "unit": "ns/op\t36090645 B/op\t  576707 allocs/op",
            "extra": "417 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration - ns/op",
            "value": 89625429,
            "unit": "ns/op",
            "extra": "417 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration - B/op",
            "value": 36090645,
            "unit": "B/op",
            "extra": "417 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration - allocs/op",
            "value": 576707,
            "unit": "allocs/op",
            "extra": "417 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume",
            "value": 50241,
            "unit": "ns/op\t   26190 B/op\t     376 allocs/op",
            "extra": "233726 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume - ns/op",
            "value": 50241,
            "unit": "ns/op",
            "extra": "233726 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume - B/op",
            "value": 26190,
            "unit": "B/op",
            "extra": "233726 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume - allocs/op",
            "value": 376,
            "unit": "allocs/op",
            "extra": "233726 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "44274230+adrienaury@users.noreply.github.com",
            "name": "Adrien Aury",
            "username": "adrienaury"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "77b748bc299b497e914462dad89be488df2ec6ee",
          "message": "fix: MaskSequence template function (#310)\n\n* fix: MaskSequence template function\r\n\r\n* style: lint\r\n\r\n* test: MaskSequence template function",
          "timestamp": "2024-07-15T18:50:00+02:00",
          "tree_id": "e2402d1b96ed70305f25f6b367d8a2a96d9e3944",
          "url": "https://github.com/CGI-FR/PIMO/commit/77b748bc299b497e914462dad89be488df2ec6ee"
        },
        "date": 1721062758198,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkPimoRun",
            "value": 28967,
            "unit": "ns/op\t   17880 B/op\t     196 allocs/op",
            "extra": "421694 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRun - ns/op",
            "value": 28967,
            "unit": "ns/op",
            "extra": "421694 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRun - B/op",
            "value": 17880,
            "unit": "B/op",
            "extra": "421694 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRun - allocs/op",
            "value": 196,
            "unit": "allocs/op",
            "extra": "421694 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge",
            "value": 1771697,
            "unit": "ns/op\t  682494 B/op\t    5938 allocs/op",
            "extra": "6396 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge - ns/op",
            "value": 1771697,
            "unit": "ns/op",
            "extra": "6396 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge - B/op",
            "value": 682494,
            "unit": "B/op",
            "extra": "6396 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge - allocs/op",
            "value": 5938,
            "unit": "allocs/op",
            "extra": "6396 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration",
            "value": 91938060,
            "unit": "ns/op\t38253281 B/op\t  610684 allocs/op",
            "extra": "445 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration - ns/op",
            "value": 91938060,
            "unit": "ns/op",
            "extra": "445 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration - B/op",
            "value": 38253281,
            "unit": "B/op",
            "extra": "445 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration - allocs/op",
            "value": 610684,
            "unit": "allocs/op",
            "extra": "445 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume",
            "value": 49610,
            "unit": "ns/op\t   26114 B/op\t     376 allocs/op",
            "extra": "239149 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume - ns/op",
            "value": 49610,
            "unit": "ns/op",
            "extra": "239149 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume - B/op",
            "value": 26114,
            "unit": "B/op",
            "extra": "239149 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume - allocs/op",
            "value": 376,
            "unit": "allocs/op",
            "extra": "239149 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "44274230+adrienaury@users.noreply.github.com",
            "name": "Adrien Aury",
            "username": "adrienaury"
          },
          "committer": {
            "email": "44274230+adrienaury@users.noreply.github.com",
            "name": "Adrien Aury",
            "username": "adrienaury"
          },
          "distinct": true,
          "id": "f3101312211f532f1ac4e8c2eddd135fff49e87f",
          "message": "fix(sequence): template function MaskSequence increment",
          "timestamp": "2024-07-16T09:58:08Z",
          "tree_id": "c43e411c45ea4e039e1811faca72427b28991580",
          "url": "https://github.com/CGI-FR/PIMO/commit/f3101312211f532f1ac4e8c2eddd135fff49e87f"
        },
        "date": 1721124457040,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkPimoRun",
            "value": 29669,
            "unit": "ns/op\t   17874 B/op\t     196 allocs/op",
            "extra": "361293 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRun - ns/op",
            "value": 29669,
            "unit": "ns/op",
            "extra": "361293 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRun - B/op",
            "value": 17874,
            "unit": "B/op",
            "extra": "361293 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRun - allocs/op",
            "value": 196,
            "unit": "allocs/op",
            "extra": "361293 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge",
            "value": 1789879,
            "unit": "ns/op\t  682509 B/op\t    5938 allocs/op",
            "extra": "6415 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge - ns/op",
            "value": 1789879,
            "unit": "ns/op",
            "extra": "6415 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge - B/op",
            "value": 682509,
            "unit": "B/op",
            "extra": "6415 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge - allocs/op",
            "value": 5938,
            "unit": "allocs/op",
            "extra": "6415 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration",
            "value": 92684332,
            "unit": "ns/op\t38025091 B/op\t  607046 allocs/op",
            "extra": "442 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration - ns/op",
            "value": 92684332,
            "unit": "ns/op",
            "extra": "442 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration - B/op",
            "value": 38025091,
            "unit": "B/op",
            "extra": "442 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration - allocs/op",
            "value": 607046,
            "unit": "allocs/op",
            "extra": "442 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume",
            "value": 50227,
            "unit": "ns/op\t   26130 B/op\t     376 allocs/op",
            "extra": "237945 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume - ns/op",
            "value": 50227,
            "unit": "ns/op",
            "extra": "237945 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume - B/op",
            "value": 26130,
            "unit": "B/op",
            "extra": "237945 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume - allocs/op",
            "value": 376,
            "unit": "allocs/op",
            "extra": "237945 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "74c17ec4b055e17c1f8c225eee351e34c5fcfb6d",
          "message": "chore(deps): bump github.com/labstack/echo/v4 from 4.11.4 to 4.12.0 (#298)\n\nBumps [github.com/labstack/echo/v4](https://github.com/labstack/echo) from 4.11.4 to 4.12.0.\r\n- [Release notes](https://github.com/labstack/echo/releases)\r\n- [Changelog](https://github.com/labstack/echo/blob/master/CHANGELOG.md)\r\n- [Commits](https://github.com/labstack/echo/compare/v4.11.4...v4.12.0)\r\n\r\n---\r\nupdated-dependencies:\r\n- dependency-name: github.com/labstack/echo/v4\r\n  dependency-type: direct:production\r\n  update-type: version-update:semver-minor\r\n...\r\n\r\nSigned-off-by: dependabot[bot] <support@github.com>\r\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2024-07-18T09:37:47+02:00",
          "tree_id": "6d0feeb1de1474392e3a745a6bf29f0e1ec66bb3",
          "url": "https://github.com/CGI-FR/PIMO/commit/74c17ec4b055e17c1f8c225eee351e34c5fcfb6d"
        },
        "date": 1721288838169,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkPimoRun",
            "value": 28793,
            "unit": "ns/op\t   17875 B/op\t     196 allocs/op",
            "extra": "356358 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRun - ns/op",
            "value": 28793,
            "unit": "ns/op",
            "extra": "356358 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRun - B/op",
            "value": 17875,
            "unit": "B/op",
            "extra": "356358 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRun - allocs/op",
            "value": 196,
            "unit": "allocs/op",
            "extra": "356358 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge",
            "value": 1774911,
            "unit": "ns/op\t  682463 B/op\t    5938 allocs/op",
            "extra": "6655 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge - ns/op",
            "value": 1774911,
            "unit": "ns/op",
            "extra": "6655 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge - B/op",
            "value": 682463,
            "unit": "B/op",
            "extra": "6655 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge - allocs/op",
            "value": 5938,
            "unit": "allocs/op",
            "extra": "6655 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration",
            "value": 92657050,
            "unit": "ns/op\t38331270 B/op\t  611904 allocs/op",
            "extra": "446 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration - ns/op",
            "value": 92657050,
            "unit": "ns/op",
            "extra": "446 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration - B/op",
            "value": 38331270,
            "unit": "B/op",
            "extra": "446 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration - allocs/op",
            "value": 611904,
            "unit": "allocs/op",
            "extra": "446 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume",
            "value": 50292,
            "unit": "ns/op\t   26103 B/op\t     376 allocs/op",
            "extra": "239833 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume - ns/op",
            "value": 50292,
            "unit": "ns/op",
            "extra": "239833 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume - B/op",
            "value": 26103,
            "unit": "B/op",
            "extra": "239833 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume - allocs/op",
            "value": 376,
            "unit": "allocs/op",
            "extra": "239833 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "efc724c2ba0b0abb62aa7e16980a88b2b6bd0216",
          "message": "chore(deps): bump github.com/spf13/cobra from 1.8.0 to 1.8.1 (#303)\n\nBumps [github.com/spf13/cobra](https://github.com/spf13/cobra) from 1.8.0 to 1.8.1.\r\n- [Release notes](https://github.com/spf13/cobra/releases)\r\n- [Commits](https://github.com/spf13/cobra/compare/v1.8.0...v1.8.1)\r\n\r\n---\r\nupdated-dependencies:\r\n- dependency-name: github.com/spf13/cobra\r\n  dependency-type: direct:production\r\n  update-type: version-update:semver-patch\r\n...\r\n\r\nSigned-off-by: dependabot[bot] <support@github.com>\r\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2024-07-18T10:11:22+02:00",
          "tree_id": "8948452a411ba3042917777468278b3b17385bfe",
          "url": "https://github.com/CGI-FR/PIMO/commit/efc724c2ba0b0abb62aa7e16980a88b2b6bd0216"
        },
        "date": 1721290847260,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkPimoRun",
            "value": 27341,
            "unit": "ns/op\t   17881 B/op\t     196 allocs/op",
            "extra": "417646 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRun - ns/op",
            "value": 27341,
            "unit": "ns/op",
            "extra": "417646 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRun - B/op",
            "value": 17881,
            "unit": "B/op",
            "extra": "417646 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRun - allocs/op",
            "value": 196,
            "unit": "allocs/op",
            "extra": "417646 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge",
            "value": 1768951,
            "unit": "ns/op\t  682506 B/op\t    5938 allocs/op",
            "extra": "6499 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge - ns/op",
            "value": 1768951,
            "unit": "ns/op",
            "extra": "6499 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge - B/op",
            "value": 682506,
            "unit": "B/op",
            "extra": "6499 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge - allocs/op",
            "value": 5938,
            "unit": "allocs/op",
            "extra": "6499 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration",
            "value": 92719851,
            "unit": "ns/op\t38482016 B/op\t  614326 allocs/op",
            "extra": "448 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration - ns/op",
            "value": 92719851,
            "unit": "ns/op",
            "extra": "448 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration - B/op",
            "value": 38482016,
            "unit": "B/op",
            "extra": "448 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration - allocs/op",
            "value": 614326,
            "unit": "allocs/op",
            "extra": "448 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume",
            "value": 51821,
            "unit": "ns/op\t   25877 B/op\t     376 allocs/op",
            "extra": "257762 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume - ns/op",
            "value": 51821,
            "unit": "ns/op",
            "extra": "257762 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume - B/op",
            "value": 25877,
            "unit": "B/op",
            "extra": "257762 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume - allocs/op",
            "value": 376,
            "unit": "allocs/op",
            "extra": "257762 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "481c9e249e831a10b86ae42b228bde8117ac8c37",
          "message": "chore(deps): bump golang.org/x/text from 0.14.0 to 0.16.0 (#302)\n\nBumps [golang.org/x/text](https://github.com/golang/text) from 0.14.0 to 0.16.0.\r\n- [Release notes](https://github.com/golang/text/releases)\r\n- [Commits](https://github.com/golang/text/compare/v0.14.0...v0.16.0)\r\n\r\n---\r\nupdated-dependencies:\r\n- dependency-name: golang.org/x/text\r\n  dependency-type: direct:production\r\n  update-type: version-update:semver-minor\r\n...\r\n\r\nSigned-off-by: dependabot[bot] <support@github.com>\r\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2024-07-18T10:22:52+02:00",
          "tree_id": "582e86ff5cddfce4aaf5f3412207c33a2adadd66",
          "url": "https://github.com/CGI-FR/PIMO/commit/481c9e249e831a10b86ae42b228bde8117ac8c37"
        },
        "date": 1721291534029,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkPimoRun",
            "value": 28919,
            "unit": "ns/op\t   17875 B/op\t     196 allocs/op",
            "extra": "359137 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRun - ns/op",
            "value": 28919,
            "unit": "ns/op",
            "extra": "359137 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRun - B/op",
            "value": 17875,
            "unit": "B/op",
            "extra": "359137 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRun - allocs/op",
            "value": 196,
            "unit": "allocs/op",
            "extra": "359137 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge",
            "value": 1789839,
            "unit": "ns/op\t  682451 B/op\t    5938 allocs/op",
            "extra": "6448 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge - ns/op",
            "value": 1789839,
            "unit": "ns/op",
            "extra": "6448 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge - B/op",
            "value": 682451,
            "unit": "B/op",
            "extra": "6448 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge - allocs/op",
            "value": 5938,
            "unit": "allocs/op",
            "extra": "6448 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration",
            "value": 91833312,
            "unit": "ns/op\t37488128 B/op\t  598547 allocs/op",
            "extra": "435 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration - ns/op",
            "value": 91833312,
            "unit": "ns/op",
            "extra": "435 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration - B/op",
            "value": 37488128,
            "unit": "B/op",
            "extra": "435 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration - allocs/op",
            "value": 598547,
            "unit": "allocs/op",
            "extra": "435 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume",
            "value": 46664,
            "unit": "ns/op\t   26102 B/op\t     376 allocs/op",
            "extra": "239968 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume - ns/op",
            "value": 46664,
            "unit": "ns/op",
            "extra": "239968 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume - B/op",
            "value": 26102,
            "unit": "B/op",
            "extra": "239968 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume - allocs/op",
            "value": 376,
            "unit": "allocs/op",
            "extra": "239968 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "c4bb3845d89b3bf77fbd9d5b025f54690db543b5",
          "message": "chore(deps): bump github.com/rs/zerolog from 1.32.0 to 1.33.0 (#301)\n\nBumps [github.com/rs/zerolog](https://github.com/rs/zerolog) from 1.32.0 to 1.33.0.\r\n- [Commits](https://github.com/rs/zerolog/compare/v1.32.0...v1.33.0)\r\n\r\n---\r\nupdated-dependencies:\r\n- dependency-name: github.com/rs/zerolog\r\n  dependency-type: direct:production\r\n  update-type: version-update:semver-minor\r\n...\r\n\r\nSigned-off-by: dependabot[bot] <support@github.com>\r\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2024-07-18T10:43:06+02:00",
          "tree_id": "5aa08cd211b4eb886e3dedc72e69160cea376b22",
          "url": "https://github.com/CGI-FR/PIMO/commit/c4bb3845d89b3bf77fbd9d5b025f54690db543b5"
        },
        "date": 1721292762174,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkPimoRun",
            "value": 27680,
            "unit": "ns/op\t   17882 B/op\t     196 allocs/op",
            "extra": "411277 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRun - ns/op",
            "value": 27680,
            "unit": "ns/op",
            "extra": "411277 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRun - B/op",
            "value": 17882,
            "unit": "B/op",
            "extra": "411277 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRun - allocs/op",
            "value": 196,
            "unit": "allocs/op",
            "extra": "411277 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge",
            "value": 1796043,
            "unit": "ns/op\t  682423 B/op\t    5938 allocs/op",
            "extra": "6312 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge - ns/op",
            "value": 1796043,
            "unit": "ns/op",
            "extra": "6312 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge - B/op",
            "value": 682423,
            "unit": "B/op",
            "extra": "6312 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge - allocs/op",
            "value": 5938,
            "unit": "allocs/op",
            "extra": "6312 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration",
            "value": 90802379,
            "unit": "ns/op\t36870702 B/op\t  588837 allocs/op",
            "extra": "427 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration - ns/op",
            "value": 90802379,
            "unit": "ns/op",
            "extra": "427 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration - B/op",
            "value": 36870702,
            "unit": "B/op",
            "extra": "427 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration - allocs/op",
            "value": 588837,
            "unit": "allocs/op",
            "extra": "427 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume",
            "value": 48538,
            "unit": "ns/op\t   26140 B/op\t     376 allocs/op",
            "extra": "237238 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume - ns/op",
            "value": 48538,
            "unit": "ns/op",
            "extra": "237238 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume - B/op",
            "value": 26140,
            "unit": "B/op",
            "extra": "237238 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume - allocs/op",
            "value": 376,
            "unit": "allocs/op",
            "extra": "237238 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "44274230+adrienaury@users.noreply.github.com",
            "name": "Adrien Aury",
            "username": "adrienaury"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "bbb4ac1d1d4beb587f3a6337c5fd079086ad130d",
          "message": "feat(sha3): add sha3 mask (#312)\n\n* feat(sha3): add sha3 mask\r\n\r\n* feat: add salt based on seed in sha3\r\n\r\n* docs(sha3): add salt based on seed in sha3\r\n\r\n* docs: fix sha3 example link",
          "timestamp": "2024-07-25T08:48:33+02:00",
          "tree_id": "ffa4d6e14e1b0480b99ab908b57031255df55778",
          "url": "https://github.com/CGI-FR/PIMO/commit/bbb4ac1d1d4beb587f3a6337c5fd079086ad130d"
        },
        "date": 1721890672634,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkPimoRun",
            "value": 28800,
            "unit": "ns/op\t   17890 B/op\t     196 allocs/op",
            "extra": "376354 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRun - ns/op",
            "value": 28800,
            "unit": "ns/op",
            "extra": "376354 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRun - B/op",
            "value": 17890,
            "unit": "B/op",
            "extra": "376354 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRun - allocs/op",
            "value": 196,
            "unit": "allocs/op",
            "extra": "376354 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge",
            "value": 1783291,
            "unit": "ns/op\t  682432 B/op\t    5938 allocs/op",
            "extra": "6501 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge - ns/op",
            "value": 1783291,
            "unit": "ns/op",
            "extra": "6501 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge - B/op",
            "value": 682432,
            "unit": "B/op",
            "extra": "6501 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge - allocs/op",
            "value": 5938,
            "unit": "allocs/op",
            "extra": "6501 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration",
            "value": 93681891,
            "unit": "ns/op\t37949160 B/op\t  605834 allocs/op",
            "extra": "441 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration - ns/op",
            "value": 93681891,
            "unit": "ns/op",
            "extra": "441 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration - B/op",
            "value": 37949160,
            "unit": "B/op",
            "extra": "441 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration - allocs/op",
            "value": 605834,
            "unit": "allocs/op",
            "extra": "441 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume",
            "value": 51770,
            "unit": "ns/op\t   26155 B/op\t     376 allocs/op",
            "extra": "236146 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume - ns/op",
            "value": 51770,
            "unit": "ns/op",
            "extra": "236146 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume - B/op",
            "value": 26155,
            "unit": "B/op",
            "extra": "236146 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume - allocs/op",
            "value": 376,
            "unit": "allocs/op",
            "extra": "236146 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "44274230+adrienaury@users.noreply.github.com",
            "name": "Adrien Aury",
            "username": "adrienaury"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "08ffe59648bcd4a0dd31524b9d0cd4f2304a3fd2",
          "message": "feat(sha3): add resistance parameter (#313)\n\n* feat(sha3): add resistance parameter\r\n\r\n* feat(sha3): add identifier generation to hashincsv\r\n\r\n* feat(sha3): fix tests",
          "timestamp": "2024-07-29T15:34:37+02:00",
          "tree_id": "c9fe091bb709c355e4830f639dba0ed88571b7e9",
          "url": "https://github.com/CGI-FR/PIMO/commit/08ffe59648bcd4a0dd31524b9d0cd4f2304a3fd2"
        },
        "date": 1722260633824,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkPimoRun",
            "value": 29036,
            "unit": "ns/op\t   17890 B/op\t     196 allocs/op",
            "extra": "379800 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRun - ns/op",
            "value": 29036,
            "unit": "ns/op",
            "extra": "379800 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRun - B/op",
            "value": 17890,
            "unit": "B/op",
            "extra": "379800 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRun - allocs/op",
            "value": 196,
            "unit": "allocs/op",
            "extra": "379800 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge",
            "value": 1779582,
            "unit": "ns/op\t  682468 B/op\t    5937 allocs/op",
            "extra": "6511 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge - ns/op",
            "value": 1779582,
            "unit": "ns/op",
            "extra": "6511 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge - B/op",
            "value": 682468,
            "unit": "B/op",
            "extra": "6511 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge - allocs/op",
            "value": 5937,
            "unit": "allocs/op",
            "extra": "6511 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration",
            "value": 92143128,
            "unit": "ns/op\t37717874 B/op\t  602186 allocs/op",
            "extra": "438 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration - ns/op",
            "value": 92143128,
            "unit": "ns/op",
            "extra": "438 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration - B/op",
            "value": 37717874,
            "unit": "B/op",
            "extra": "438 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration - allocs/op",
            "value": 602186,
            "unit": "allocs/op",
            "extra": "438 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume",
            "value": 48999,
            "unit": "ns/op\t   25914 B/op\t     376 allocs/op",
            "extra": "263120 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume - ns/op",
            "value": 48999,
            "unit": "ns/op",
            "extra": "263120 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume - B/op",
            "value": 25914,
            "unit": "B/op",
            "extra": "263120 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume - allocs/op",
            "value": 376,
            "unit": "allocs/op",
            "extra": "263120 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "44274230+adrienaury@users.noreply.github.com",
            "name": "Adrien Aury",
            "username": "adrienaury"
          },
          "committer": {
            "email": "44274230+adrienaury@users.noreply.github.com",
            "name": "Adrien Aury",
            "username": "adrienaury"
          },
          "distinct": true,
          "id": "b03422649835f58c387be247ece186f5e51c235d",
          "message": "docs: hashincsv identifier",
          "timestamp": "2024-07-29T14:11:17Z",
          "tree_id": "2f890f93eb8c9aebb9adaee6d15d12251b8b25e8",
          "url": "https://github.com/CGI-FR/PIMO/commit/b03422649835f58c387be247ece186f5e51c235d"
        },
        "date": 1722262848963,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkPimoRun",
            "value": 29115,
            "unit": "ns/op\t   17886 B/op\t     196 allocs/op",
            "extra": "396794 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRun - ns/op",
            "value": 29115,
            "unit": "ns/op",
            "extra": "396794 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRun - B/op",
            "value": 17886,
            "unit": "B/op",
            "extra": "396794 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRun - allocs/op",
            "value": 196,
            "unit": "allocs/op",
            "extra": "396794 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge",
            "value": 1812070,
            "unit": "ns/op\t  682489 B/op\t    5938 allocs/op",
            "extra": "6356 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge - ns/op",
            "value": 1812070,
            "unit": "ns/op",
            "extra": "6356 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge - B/op",
            "value": 682489,
            "unit": "B/op",
            "extra": "6356 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge - allocs/op",
            "value": 5938,
            "unit": "allocs/op",
            "extra": "6356 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration",
            "value": 91356196,
            "unit": "ns/op\t36793087 B/op\t  587623 allocs/op",
            "extra": "426 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration - ns/op",
            "value": 91356196,
            "unit": "ns/op",
            "extra": "426 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration - B/op",
            "value": 36793087,
            "unit": "B/op",
            "extra": "426 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration - allocs/op",
            "value": 587623,
            "unit": "allocs/op",
            "extra": "426 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume",
            "value": 49412,
            "unit": "ns/op\t   25878 B/op\t     376 allocs/op",
            "extra": "257624 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume - ns/op",
            "value": 49412,
            "unit": "ns/op",
            "extra": "257624 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume - B/op",
            "value": 25878,
            "unit": "B/op",
            "extra": "257624 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume - allocs/op",
            "value": 376,
            "unit": "allocs/op",
            "extra": "257624 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "5015aacbbe4a95fc0c52847d6aaf18a0064729d5",
          "message": "chore(deps): bump github.com/goccy/go-yaml from 1.11.3 to 1.12.0 (#311)\n\nBumps [github.com/goccy/go-yaml](https://github.com/goccy/go-yaml) from 1.11.3 to 1.12.0.\r\n- [Release notes](https://github.com/goccy/go-yaml/releases)\r\n- [Changelog](https://github.com/goccy/go-yaml/blob/master/CHANGELOG.md)\r\n- [Commits](https://github.com/goccy/go-yaml/compare/v1.11.3...v1.12.0)\r\n\r\n---\r\nupdated-dependencies:\r\n- dependency-name: github.com/goccy/go-yaml\r\n  dependency-type: direct:production\r\n  update-type: version-update:semver-minor\r\n...\r\n\r\nSigned-off-by: dependabot[bot] <support@github.com>\r\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2024-07-30T09:13:52+02:00",
          "tree_id": "96d9ddd8725370c7ae4868421cd3b802d97c6c20",
          "url": "https://github.com/CGI-FR/PIMO/commit/5015aacbbe4a95fc0c52847d6aaf18a0064729d5"
        },
        "date": 1722324207303,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkPimoRun",
            "value": 27473,
            "unit": "ns/op\t   17882 B/op\t     196 allocs/op",
            "extra": "411262 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRun - ns/op",
            "value": 27473,
            "unit": "ns/op",
            "extra": "411262 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRun - B/op",
            "value": 17882,
            "unit": "B/op",
            "extra": "411262 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRun - allocs/op",
            "value": 196,
            "unit": "allocs/op",
            "extra": "411262 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge",
            "value": 1787139,
            "unit": "ns/op\t  682490 B/op\t    5937 allocs/op",
            "extra": "6510 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge - ns/op",
            "value": 1787139,
            "unit": "ns/op",
            "extra": "6510 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge - B/op",
            "value": 682490,
            "unit": "B/op",
            "extra": "6510 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge - allocs/op",
            "value": 5937,
            "unit": "allocs/op",
            "extra": "6510 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration",
            "value": 93608413,
            "unit": "ns/op\t37871887 B/op\t  604617 allocs/op",
            "extra": "440 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration - ns/op",
            "value": 93608413,
            "unit": "ns/op",
            "extra": "440 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration - B/op",
            "value": 37871887,
            "unit": "B/op",
            "extra": "440 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration - allocs/op",
            "value": 604617,
            "unit": "allocs/op",
            "extra": "440 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume",
            "value": 51286,
            "unit": "ns/op\t   26112 B/op\t     376 allocs/op",
            "extra": "239245 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume - ns/op",
            "value": 51286,
            "unit": "ns/op",
            "extra": "239245 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume - B/op",
            "value": 26112,
            "unit": "B/op",
            "extra": "239245 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume - allocs/op",
            "value": 376,
            "unit": "allocs/op",
            "extra": "239245 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "e6219a1036d68e7a3a9b6f00b6d854dd328743ac",
          "message": "chore(deps): bump braces from 3.0.2 to 3.0.3 in /web/play (#314)\n\nBumps [braces](https://github.com/micromatch/braces) from 3.0.2 to 3.0.3.\r\n- [Changelog](https://github.com/micromatch/braces/blob/master/CHANGELOG.md)\r\n- [Commits](https://github.com/micromatch/braces/compare/3.0.2...3.0.3)\r\n\r\n---\r\nupdated-dependencies:\r\n- dependency-name: braces\r\n  dependency-type: indirect\r\n...\r\n\r\nSigned-off-by: dependabot[bot] <support@github.com>\r\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2024-07-30T09:46:00+02:00",
          "tree_id": "359b7b58dd8b117253dc722fb03e84312cd29e9f",
          "url": "https://github.com/CGI-FR/PIMO/commit/e6219a1036d68e7a3a9b6f00b6d854dd328743ac"
        },
        "date": 1722326124302,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkPimoRun",
            "value": 26958,
            "unit": "ns/op\t   17880 B/op\t     196 allocs/op",
            "extra": "424608 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRun - ns/op",
            "value": 26958,
            "unit": "ns/op",
            "extra": "424608 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRun - B/op",
            "value": 17880,
            "unit": "B/op",
            "extra": "424608 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRun - allocs/op",
            "value": 196,
            "unit": "allocs/op",
            "extra": "424608 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge",
            "value": 1809674,
            "unit": "ns/op\t  682458 B/op\t    5938 allocs/op",
            "extra": "6379 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge - ns/op",
            "value": 1809674,
            "unit": "ns/op",
            "extra": "6379 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge - B/op",
            "value": 682458,
            "unit": "B/op",
            "extra": "6379 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge - allocs/op",
            "value": 5938,
            "unit": "allocs/op",
            "extra": "6379 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration",
            "value": 88871828,
            "unit": "ns/op\t35934190 B/op\t  574276 allocs/op",
            "extra": "415 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration - ns/op",
            "value": 88871828,
            "unit": "ns/op",
            "extra": "415 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration - B/op",
            "value": 35934190,
            "unit": "B/op",
            "extra": "415 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration - allocs/op",
            "value": 574276,
            "unit": "allocs/op",
            "extra": "415 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume",
            "value": 53714,
            "unit": "ns/op\t   26154 B/op\t     376 allocs/op",
            "extra": "236262 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume - ns/op",
            "value": 53714,
            "unit": "ns/op",
            "extra": "236262 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume - B/op",
            "value": 26154,
            "unit": "B/op",
            "extra": "236262 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume - allocs/op",
            "value": 376,
            "unit": "allocs/op",
            "extra": "236262 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "44274230+adrienaury@users.noreply.github.com",
            "name": "Adrien Aury",
            "username": "adrienaury"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "f3c936c09da83bac9ce2385cb966c8810fa4462c",
          "message": "feat: preserve list (#321)\n\n* feat: preserve list\r\n\r\n* test: preserve list\r\n\r\n* docs: preserve-list",
          "timestamp": "2024-09-03T10:14:07+02:00",
          "tree_id": "84c2f0304bbaf470f1fcf13ba646c90f27021325",
          "url": "https://github.com/CGI-FR/PIMO/commit/f3c936c09da83bac9ce2385cb966c8810fa4462c"
        },
        "date": 1725351832260,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkPimoRun",
            "value": 27572,
            "unit": "ns/op\t   17883 B/op\t     195 allocs/op",
            "extra": "407001 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRun - ns/op",
            "value": 27572,
            "unit": "ns/op",
            "extra": "407001 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRun - B/op",
            "value": 17883,
            "unit": "B/op",
            "extra": "407001 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRun - allocs/op",
            "value": 195,
            "unit": "allocs/op",
            "extra": "407001 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge",
            "value": 1815967,
            "unit": "ns/op\t  682344 B/op\t    5937 allocs/op",
            "extra": "6264 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge - ns/op",
            "value": 1815967,
            "unit": "ns/op",
            "extra": "6264 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge - B/op",
            "value": 682344,
            "unit": "B/op",
            "extra": "6264 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge - allocs/op",
            "value": 5937,
            "unit": "allocs/op",
            "extra": "6264 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration",
            "value": 90588315,
            "unit": "ns/op\t36483275 B/op\t  582772 allocs/op",
            "extra": "422 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration - ns/op",
            "value": 90588315,
            "unit": "ns/op",
            "extra": "422 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration - B/op",
            "value": 36483275,
            "unit": "B/op",
            "extra": "422 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration - allocs/op",
            "value": 582772,
            "unit": "allocs/op",
            "extra": "422 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume",
            "value": 53887,
            "unit": "ns/op\t   26088 B/op\t     376 allocs/op",
            "extra": "241011 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume - ns/op",
            "value": 53887,
            "unit": "ns/op",
            "extra": "241011 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume - B/op",
            "value": 26088,
            "unit": "B/op",
            "extra": "241011 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume - allocs/op",
            "value": 376,
            "unit": "allocs/op",
            "extra": "241011 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "0c92f4624dda1d1446e65fa482d17de699c25778",
          "message": "chore(deps): bump golang.org/x/crypto from 0.25.0 to 0.27.0 (#323)\n\nBumps [golang.org/x/crypto](https://github.com/golang/crypto) from 0.25.0 to 0.27.0.\r\n- [Commits](https://github.com/golang/crypto/compare/v0.25.0...v0.27.0)\r\n\r\n---\r\nupdated-dependencies:\r\n- dependency-name: golang.org/x/crypto\r\n  dependency-type: direct:production\r\n  update-type: version-update:semver-minor\r\n...\r\n\r\nSigned-off-by: dependabot[bot] <support@github.com>\r\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2024-09-09T21:12:56+02:00",
          "tree_id": "3e594274c4f729b43860ff714ee61793cfede214",
          "url": "https://github.com/CGI-FR/PIMO/commit/0c92f4624dda1d1446e65fa482d17de699c25778"
        },
        "date": 1725909749939,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkPimoRun",
            "value": 27766,
            "unit": "ns/op\t   17881 B/op\t     196 allocs/op",
            "extra": "417440 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRun - ns/op",
            "value": 27766,
            "unit": "ns/op",
            "extra": "417440 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRun - B/op",
            "value": 17881,
            "unit": "B/op",
            "extra": "417440 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRun - allocs/op",
            "value": 196,
            "unit": "allocs/op",
            "extra": "417440 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge",
            "value": 1805978,
            "unit": "ns/op\t  682485 B/op\t    5938 allocs/op",
            "extra": "6390 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge - ns/op",
            "value": 1805978,
            "unit": "ns/op",
            "extra": "6390 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge - B/op",
            "value": 682485,
            "unit": "B/op",
            "extra": "6390 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge - allocs/op",
            "value": 5938,
            "unit": "allocs/op",
            "extra": "6390 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration",
            "value": 91631901,
            "unit": "ns/op\t37257776 B/op\t  594908 allocs/op",
            "extra": "432 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration - ns/op",
            "value": 91631901,
            "unit": "ns/op",
            "extra": "432 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration - B/op",
            "value": 37257776,
            "unit": "B/op",
            "extra": "432 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration - allocs/op",
            "value": 594908,
            "unit": "allocs/op",
            "extra": "432 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume",
            "value": 48962,
            "unit": "ns/op\t   25998 B/op\t     376 allocs/op",
            "extra": "247854 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume - ns/op",
            "value": 48962,
            "unit": "ns/op",
            "extra": "247854 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume - B/op",
            "value": 25998,
            "unit": "B/op",
            "extra": "247854 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume - allocs/op",
            "value": 376,
            "unit": "allocs/op",
            "extra": "247854 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "f96ce17ef7158fee6a52690e6149d4d1a06881b2",
          "message": "chore(deps): bump github.com/Masterminds/sprig/v3 from 3.2.3 to 3.3.0 (#319)\n\nBumps [github.com/Masterminds/sprig/v3](https://github.com/Masterminds/sprig) from 3.2.3 to 3.3.0.\r\n- [Release notes](https://github.com/Masterminds/sprig/releases)\r\n- [Changelog](https://github.com/Masterminds/sprig/blob/master/CHANGELOG.md)\r\n- [Commits](https://github.com/Masterminds/sprig/compare/v3.2.3...v3.3.0)\r\n\r\n---\r\nupdated-dependencies:\r\n- dependency-name: github.com/Masterminds/sprig/v3\r\n  dependency-type: direct:production\r\n  update-type: version-update:semver-minor\r\n...\r\n\r\nSigned-off-by: dependabot[bot] <support@github.com>\r\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2024-09-10T09:20:06+02:00",
          "tree_id": "90acf95b9f134f45e86b193bc9013cb5c18a5514",
          "url": "https://github.com/CGI-FR/PIMO/commit/f96ce17ef7158fee6a52690e6149d4d1a06881b2"
        },
        "date": 1725953376969,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkPimoRun",
            "value": 27385,
            "unit": "ns/op\t   17881 B/op\t     196 allocs/op",
            "extra": "417612 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRun - ns/op",
            "value": 27385,
            "unit": "ns/op",
            "extra": "417612 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRun - B/op",
            "value": 17881,
            "unit": "B/op",
            "extra": "417612 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRun - allocs/op",
            "value": 196,
            "unit": "allocs/op",
            "extra": "417612 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge",
            "value": 1771165,
            "unit": "ns/op\t  682479 B/op\t    5938 allocs/op",
            "extra": "6704 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge - ns/op",
            "value": 1771165,
            "unit": "ns/op",
            "extra": "6704 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge - B/op",
            "value": 682479,
            "unit": "B/op",
            "extra": "6704 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge - allocs/op",
            "value": 5938,
            "unit": "allocs/op",
            "extra": "6704 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration",
            "value": 92872148,
            "unit": "ns/op\t38483362 B/op\t  614330 allocs/op",
            "extra": "448 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration - ns/op",
            "value": 92872148,
            "unit": "ns/op",
            "extra": "448 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration - B/op",
            "value": 38483362,
            "unit": "B/op",
            "extra": "448 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration - allocs/op",
            "value": 614330,
            "unit": "allocs/op",
            "extra": "448 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume",
            "value": 47356,
            "unit": "ns/op\t   26051 B/op\t     376 allocs/op",
            "extra": "243786 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume - ns/op",
            "value": 47356,
            "unit": "ns/op",
            "extra": "243786 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume - B/op",
            "value": 26051,
            "unit": "B/op",
            "extra": "243786 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume - allocs/op",
            "value": 376,
            "unit": "allocs/op",
            "extra": "243786 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "1470097833b214590dc31062bb5aba74befd6870",
          "message": "chore(deps): bump unzip-stream from 0.3.1 to 0.3.4 in /web/play (#324)\n\nBumps [unzip-stream](https://github.com/mhr3/unzip-stream) from 0.3.1 to 0.3.4.\r\n- [Commits](https://github.com/mhr3/unzip-stream/compare/v0.3.1...v0.3.4)\r\n\r\n---\r\nupdated-dependencies:\r\n- dependency-name: unzip-stream\r\n  dependency-type: indirect\r\n...\r\n\r\nSigned-off-by: dependabot[bot] <support@github.com>\r\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2024-09-10T09:36:28+02:00",
          "tree_id": "3a5d2b4231a4b08858d25032f51e5f68881840ad",
          "url": "https://github.com/CGI-FR/PIMO/commit/1470097833b214590dc31062bb5aba74befd6870"
        },
        "date": 1725954352222,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkPimoRun",
            "value": 28743,
            "unit": "ns/op\t   17875 B/op\t     196 allocs/op",
            "extra": "357736 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRun - ns/op",
            "value": 28743,
            "unit": "ns/op",
            "extra": "357736 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRun - B/op",
            "value": 17875,
            "unit": "B/op",
            "extra": "357736 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRun - allocs/op",
            "value": 196,
            "unit": "allocs/op",
            "extra": "357736 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge",
            "value": 1794314,
            "unit": "ns/op\t  682445 B/op\t    5937 allocs/op",
            "extra": "6618 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge - ns/op",
            "value": 1794314,
            "unit": "ns/op",
            "extra": "6618 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge - B/op",
            "value": 682445,
            "unit": "B/op",
            "extra": "6618 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge - allocs/op",
            "value": 5937,
            "unit": "allocs/op",
            "extra": "6618 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration",
            "value": 92534529,
            "unit": "ns/op\t38254519 B/op\t  610690 allocs/op",
            "extra": "445 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration - ns/op",
            "value": 92534529,
            "unit": "ns/op",
            "extra": "445 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration - B/op",
            "value": 38254519,
            "unit": "B/op",
            "extra": "445 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration - allocs/op",
            "value": 610690,
            "unit": "allocs/op",
            "extra": "445 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume",
            "value": 50734,
            "unit": "ns/op\t   25929 B/op\t     376 allocs/op",
            "extra": "261690 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume - ns/op",
            "value": 50734,
            "unit": "ns/op",
            "extra": "261690 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume - B/op",
            "value": 25929,
            "unit": "B/op",
            "extra": "261690 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume - allocs/op",
            "value": 376,
            "unit": "allocs/op",
            "extra": "261690 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "44274230+adrienaury@users.noreply.github.com",
            "name": "Adrien Aury",
            "username": "adrienaury"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "2b8a930a2e11326a98b2b49d9fe96adc05ff68a6",
          "message": "perf: pgo and json serialisation optimizations (#325)\n\n* Add files via upload\r\n\r\n* perf: fast json serialization\r\n\r\n* style: lint\r\n\r\n* docs: CHANGELOG.md",
          "timestamp": "2024-09-13T16:02:07+02:00",
          "tree_id": "cd63476007061384c6fa51217385caae7222c1bb",
          "url": "https://github.com/CGI-FR/PIMO/commit/2b8a930a2e11326a98b2b49d9fe96adc05ff68a6"
        },
        "date": 1726236736661,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkPimoRun",
            "value": 21639,
            "unit": "ns/op\t   16231 B/op\t     140 allocs/op",
            "extra": "562146 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRun - ns/op",
            "value": 21639,
            "unit": "ns/op",
            "extra": "562146 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRun - B/op",
            "value": 16231,
            "unit": "B/op",
            "extra": "562146 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRun - allocs/op",
            "value": 140,
            "unit": "allocs/op",
            "extra": "562146 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge",
            "value": 1293420,
            "unit": "ns/op\t  512591 B/op\t    1777 allocs/op",
            "extra": "8127 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge - ns/op",
            "value": 1293420,
            "unit": "ns/op",
            "extra": "8127 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge - B/op",
            "value": 512591,
            "unit": "B/op",
            "extra": "8127 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge - allocs/op",
            "value": 1777,
            "unit": "allocs/op",
            "extra": "8127 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration",
            "value": 92184315,
            "unit": "ns/op\t38747160 B/op\t  482666 allocs/op",
            "extra": "540 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration - ns/op",
            "value": 92184315,
            "unit": "ns/op",
            "extra": "540 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration - B/op",
            "value": 38747160,
            "unit": "B/op",
            "extra": "540 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration - allocs/op",
            "value": 482666,
            "unit": "allocs/op",
            "extra": "540 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume",
            "value": 32622,
            "unit": "ns/op\t   21401 B/op\t     261 allocs/op",
            "extra": "387909 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume - ns/op",
            "value": 32622,
            "unit": "ns/op",
            "extra": "387909 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume - B/op",
            "value": 21401,
            "unit": "B/op",
            "extra": "387909 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume - allocs/op",
            "value": 261,
            "unit": "allocs/op",
            "extra": "387909 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "44274230+adrienaury@users.noreply.github.com",
            "name": "Adrien Aury",
            "username": "adrienaury"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "8e59c7c98e5d1d8c5cded600cc828d36eb689912",
          "message": "feat(hashincsv): add param to help configure identifier (#327)\n\n* feat: add parameter maxstrlen\r\n\r\n* feat: control maxstrlen\r\n\r\n* test: add parameter maxstrlen\r\n\r\n* style: lint\r\n\r\n* test: fix venom test\r\n\r\n* feat: add maxstrlen in json schema",
          "timestamp": "2024-09-16T14:57:08+02:00",
          "tree_id": "365c6db62d88ebfd26c8af845a42ff566cc206a0",
          "url": "https://github.com/CGI-FR/PIMO/commit/8e59c7c98e5d1d8c5cded600cc828d36eb689912"
        },
        "date": 1726492039884,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkPimoRun",
            "value": 21672,
            "unit": "ns/op\t   16232 B/op\t     140 allocs/op",
            "extra": "559711 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRun - ns/op",
            "value": 21672,
            "unit": "ns/op",
            "extra": "559711 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRun - B/op",
            "value": 16232,
            "unit": "B/op",
            "extra": "559711 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRun - allocs/op",
            "value": 140,
            "unit": "allocs/op",
            "extra": "559711 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge",
            "value": 1267735,
            "unit": "ns/op\t  512589 B/op\t    1777 allocs/op",
            "extra": "8811 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge - ns/op",
            "value": 1267735,
            "unit": "ns/op",
            "extra": "8811 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge - B/op",
            "value": 512589,
            "unit": "B/op",
            "extra": "8811 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge - allocs/op",
            "value": 1777,
            "unit": "allocs/op",
            "extra": "8811 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration",
            "value": 96795328,
            "unit": "ns/op\t40782037 B/op\t  508198 allocs/op",
            "extra": "571 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration - ns/op",
            "value": 96795328,
            "unit": "ns/op",
            "extra": "571 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration - B/op",
            "value": 40782037,
            "unit": "B/op",
            "extra": "571 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration - allocs/op",
            "value": 508198,
            "unit": "allocs/op",
            "extra": "571 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume",
            "value": 33028,
            "unit": "ns/op\t   21584 B/op\t     261 allocs/op",
            "extra": "366288 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume - ns/op",
            "value": 33028,
            "unit": "ns/op",
            "extra": "366288 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume - B/op",
            "value": 21584,
            "unit": "B/op",
            "extra": "366288 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume - allocs/op",
            "value": 261,
            "unit": "allocs/op",
            "extra": "366288 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "44274230+adrienaury@users.noreply.github.com",
            "name": "Adrien Aury",
            "username": "adrienaury"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "93bb69a8f55b60e3c5e995111aafe6f35b738b8a",
          "message": "fix: regression pimo play (#328)\n\n* fix: pimo play wasm\r\n\r\n* fix: pimo play wasm",
          "timestamp": "2024-09-16T16:04:55+02:00",
          "tree_id": "5ccab2e945b5a9e30e51cf3e2f1f3861ec9bd4a6",
          "url": "https://github.com/CGI-FR/PIMO/commit/93bb69a8f55b60e3c5e995111aafe6f35b738b8a"
        },
        "date": 1726496125676,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkPimoRun",
            "value": 22272,
            "unit": "ns/op\t   16234 B/op\t     140 allocs/op",
            "extra": "542208 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRun - ns/op",
            "value": 22272,
            "unit": "ns/op",
            "extra": "542208 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRun - B/op",
            "value": 16234,
            "unit": "B/op",
            "extra": "542208 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRun - allocs/op",
            "value": 140,
            "unit": "allocs/op",
            "extra": "542208 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge",
            "value": 1322291,
            "unit": "ns/op\t  512588 B/op\t    1777 allocs/op",
            "extra": "8316 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge - ns/op",
            "value": 1322291,
            "unit": "ns/op",
            "extra": "8316 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge - B/op",
            "value": 512588,
            "unit": "B/op",
            "extra": "8316 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge - allocs/op",
            "value": 1777,
            "unit": "allocs/op",
            "extra": "8316 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration",
            "value": 94245991,
            "unit": "ns/op\t39008426 B/op\t  485952 allocs/op",
            "extra": "544 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration - ns/op",
            "value": 94245991,
            "unit": "ns/op",
            "extra": "544 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration - B/op",
            "value": 39008426,
            "unit": "B/op",
            "extra": "544 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration - allocs/op",
            "value": 485952,
            "unit": "allocs/op",
            "extra": "544 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume",
            "value": 33863,
            "unit": "ns/op\t   21599 B/op\t     261 allocs/op",
            "extra": "364741 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume - ns/op",
            "value": 33863,
            "unit": "ns/op",
            "extra": "364741 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume - B/op",
            "value": 21599,
            "unit": "B/op",
            "extra": "364741 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume - allocs/op",
            "value": 261,
            "unit": "allocs/op",
            "extra": "364741 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "44274230+adrienaury@users.noreply.github.com",
            "name": "Adrien Aury",
            "username": "adrienaury"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "ee2f10fdb67e092fe90cdfcb4c83b80c48d26485",
          "message": "fix: type casting issues with add, add-transient, choice or hash (#329)\n\n* feat: add protections in masks with user defined content\r\n\r\n* fix:  add, add-transient, choice or hash to create complex structures",
          "timestamp": "2024-09-16T18:04:21+02:00",
          "tree_id": "aff8626bab627148047300d4cc7cac934e0f33e0",
          "url": "https://github.com/CGI-FR/PIMO/commit/ee2f10fdb67e092fe90cdfcb4c83b80c48d26485"
        },
        "date": 1726503290588,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkPimoRun",
            "value": 22666,
            "unit": "ns/op\t   16237 B/op\t     140 allocs/op",
            "extra": "527018 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRun - ns/op",
            "value": 22666,
            "unit": "ns/op",
            "extra": "527018 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRun - B/op",
            "value": 16237,
            "unit": "B/op",
            "extra": "527018 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRun - allocs/op",
            "value": 140,
            "unit": "allocs/op",
            "extra": "527018 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge",
            "value": 1393534,
            "unit": "ns/op\t  512700 B/op\t    1778 allocs/op",
            "extra": "7341 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge - ns/op",
            "value": 1393534,
            "unit": "ns/op",
            "extra": "7341 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge - B/op",
            "value": 512700,
            "unit": "B/op",
            "extra": "7341 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge - allocs/op",
            "value": 1778,
            "unit": "allocs/op",
            "extra": "7341 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration",
            "value": 95421690,
            "unit": "ns/op\t38551769 B/op\t  480198 allocs/op",
            "extra": "537 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration - ns/op",
            "value": 95421690,
            "unit": "ns/op",
            "extra": "537 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration - B/op",
            "value": 38551769,
            "unit": "B/op",
            "extra": "537 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration - allocs/op",
            "value": 480198,
            "unit": "allocs/op",
            "extra": "537 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume",
            "value": 32688,
            "unit": "ns/op\t   21484 B/op\t     261 allocs/op",
            "extra": "377775 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume - ns/op",
            "value": 32688,
            "unit": "ns/op",
            "extra": "377775 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume - B/op",
            "value": 21484,
            "unit": "B/op",
            "extra": "377775 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume - allocs/op",
            "value": 261,
            "unit": "allocs/op",
            "extra": "377775 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "44274230+adrienaury@users.noreply.github.com",
            "name": "Adrien Aury",
            "username": "adrienaury"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "78f6c6153e7f134c9b11cdcade918646f18baa33",
          "message": "perf: clean types and json performance (#330)\n\n* fix:  weigthedChoice to create complex structures\r\n\r\n* perf: improve json to dictionary\r\n\r\n* fix: regression\r\n\r\n* perf(pipe): test without copy\r\n\r\n* perf: do not use reflect in selector\r\n\r\n* docs: changelog",
          "timestamp": "2024-09-19T13:18:43+02:00",
          "tree_id": "fea0a6f29b9cbf86f046fabb9556b4d5d6eff7e7",
          "url": "https://github.com/CGI-FR/PIMO/commit/78f6c6153e7f134c9b11cdcade918646f18baa33"
        },
        "date": 1726745336803,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkPimoRun",
            "value": 21487,
            "unit": "ns/op\t   16392 B/op\t     141 allocs/op",
            "extra": "557959 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRun - ns/op",
            "value": 21487,
            "unit": "ns/op",
            "extra": "557959 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRun - B/op",
            "value": 16392,
            "unit": "B/op",
            "extra": "557959 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRun - allocs/op",
            "value": 141,
            "unit": "allocs/op",
            "extra": "557959 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge",
            "value": 1229547,
            "unit": "ns/op\t  531737 B/op\t    1775 allocs/op",
            "extra": "9050 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge - ns/op",
            "value": 1229547,
            "unit": "ns/op",
            "extra": "9050 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge - B/op",
            "value": 531737,
            "unit": "B/op",
            "extra": "9050 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge - allocs/op",
            "value": 1775,
            "unit": "allocs/op",
            "extra": "9050 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration",
            "value": 97418450,
            "unit": "ns/op\t40714390 B/op\t  507378 allocs/op",
            "extra": "570 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration - ns/op",
            "value": 97418450,
            "unit": "ns/op",
            "extra": "570 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration - B/op",
            "value": 40714390,
            "unit": "B/op",
            "extra": "570 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration - allocs/op",
            "value": 507378,
            "unit": "allocs/op",
            "extra": "570 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume",
            "value": 33246,
            "unit": "ns/op\t   21375 B/op\t     261 allocs/op",
            "extra": "391020 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume - ns/op",
            "value": 33246,
            "unit": "ns/op",
            "extra": "391020 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume - B/op",
            "value": 21375,
            "unit": "B/op",
            "extra": "391020 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume - allocs/op",
            "value": 261,
            "unit": "allocs/op",
            "extra": "391020 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "44274230+adrienaury@users.noreply.github.com",
            "name": "Adrien Aury",
            "username": "adrienaury"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "481d139ef5a4d947531e1bc253726012b783b352",
          "message": "perf: load resources once (#331)\n\n* fix: load CSV once\r\n\r\n* fix: load uri resource once\r\n\r\n* fix: load uri resource once",
          "timestamp": "2024-09-19T15:33:31+02:00",
          "tree_id": "6006059a0714d8c5e5b642c9067c2d3f887580d0",
          "url": "https://github.com/CGI-FR/PIMO/commit/481d139ef5a4d947531e1bc253726012b783b352"
        },
        "date": 1726753425348,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkPimoRun",
            "value": 21533,
            "unit": "ns/op\t   16392 B/op\t     141 allocs/op",
            "extra": "554238 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRun - ns/op",
            "value": 21533,
            "unit": "ns/op",
            "extra": "554238 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRun - B/op",
            "value": 16392,
            "unit": "B/op",
            "extra": "554238 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRun - allocs/op",
            "value": 141,
            "unit": "allocs/op",
            "extra": "554238 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge",
            "value": 1230151,
            "unit": "ns/op\t  531643 B/op\t    1776 allocs/op",
            "extra": "8942 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge - ns/op",
            "value": 1230151,
            "unit": "ns/op",
            "extra": "8942 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge - B/op",
            "value": 531643,
            "unit": "B/op",
            "extra": "8942 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge - allocs/op",
            "value": 1776,
            "unit": "allocs/op",
            "extra": "8942 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration",
            "value": 96590971,
            "unit": "ns/op\t40582598 B/op\t  507388 allocs/op",
            "extra": "572 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration - ns/op",
            "value": 96590971,
            "unit": "ns/op",
            "extra": "572 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration - B/op",
            "value": 40582598,
            "unit": "B/op",
            "extra": "572 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration - allocs/op",
            "value": 507388,
            "unit": "allocs/op",
            "extra": "572 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume",
            "value": 33963,
            "unit": "ns/op\t   21436 B/op\t     261 allocs/op",
            "extra": "358215 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume - ns/op",
            "value": 33963,
            "unit": "ns/op",
            "extra": "358215 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume - B/op",
            "value": 21436,
            "unit": "B/op",
            "extra": "358215 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume - allocs/op",
            "value": 261,
            "unit": "allocs/op",
            "extra": "358215 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "44274230+adrienaury@users.noreply.github.com",
            "name": "Adrien Aury",
            "username": "adrienaury"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "704a1b5ee2e555e1ae86efdcd225d737c8e2f14b",
          "message": "fix: timeline should not overwrite existing data (#333)",
          "timestamp": "2024-09-19T17:53:45+02:00",
          "tree_id": "fb1b2cd33cd344854159f066755a0df26fe9648e",
          "url": "https://github.com/CGI-FR/PIMO/commit/704a1b5ee2e555e1ae86efdcd225d737c8e2f14b"
        },
        "date": 1726761850123,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkPimoRun",
            "value": 21929,
            "unit": "ns/op\t   16394 B/op\t     141 allocs/op",
            "extra": "541881 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRun - ns/op",
            "value": 21929,
            "unit": "ns/op",
            "extra": "541881 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRun - B/op",
            "value": 16394,
            "unit": "B/op",
            "extra": "541881 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRun - allocs/op",
            "value": 141,
            "unit": "allocs/op",
            "extra": "541881 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge",
            "value": 1241794,
            "unit": "ns/op\t  531705 B/op\t    1777 allocs/op",
            "extra": "8917 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge - ns/op",
            "value": 1241794,
            "unit": "ns/op",
            "extra": "8917 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge - B/op",
            "value": 531705,
            "unit": "B/op",
            "extra": "8917 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge - allocs/op",
            "value": 1777,
            "unit": "allocs/op",
            "extra": "8917 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration",
            "value": 97788268,
            "unit": "ns/op\t41005445 B/op\t  512337 allocs/op",
            "extra": "578 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration - ns/op",
            "value": 97788268,
            "unit": "ns/op",
            "extra": "578 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration - B/op",
            "value": 41005445,
            "unit": "B/op",
            "extra": "578 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration - allocs/op",
            "value": 512337,
            "unit": "allocs/op",
            "extra": "578 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume",
            "value": 34512,
            "unit": "ns/op\t   21617 B/op\t     261 allocs/op",
            "extra": "362745 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume - ns/op",
            "value": 34512,
            "unit": "ns/op",
            "extra": "362745 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume - B/op",
            "value": 21617,
            "unit": "B/op",
            "extra": "362745 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume - allocs/op",
            "value": 261,
            "unit": "allocs/op",
            "extra": "362745 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "44274230+adrienaury@users.noreply.github.com",
            "name": "Adrien Aury",
            "username": "adrienaury"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "061009561a57eded496b629d74ec311700027508",
          "message": "perf: update default pgo profile",
          "timestamp": "2024-09-24T10:17:08+02:00",
          "tree_id": "d747195472a773df7757d004abdd65128bdc94d9",
          "url": "https://github.com/CGI-FR/PIMO/commit/061009561a57eded496b629d74ec311700027508"
        },
        "date": 1727166446808,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkPimoRun",
            "value": 21510,
            "unit": "ns/op\t   16391 B/op\t     141 allocs/op",
            "extra": "561501 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRun - ns/op",
            "value": 21510,
            "unit": "ns/op",
            "extra": "561501 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRun - B/op",
            "value": 16391,
            "unit": "B/op",
            "extra": "561501 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRun - allocs/op",
            "value": 141,
            "unit": "allocs/op",
            "extra": "561501 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge",
            "value": 1220387,
            "unit": "ns/op\t  531625 B/op\t    1776 allocs/op",
            "extra": "9147 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge - ns/op",
            "value": 1220387,
            "unit": "ns/op",
            "extra": "9147 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge - B/op",
            "value": 531625,
            "unit": "B/op",
            "extra": "9147 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge - allocs/op",
            "value": 1776,
            "unit": "allocs/op",
            "extra": "9147 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration",
            "value": 97969521,
            "unit": "ns/op\t41697848 B/op\t  520564 allocs/op",
            "extra": "588 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration - ns/op",
            "value": 97969521,
            "unit": "ns/op",
            "extra": "588 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration - B/op",
            "value": 41697848,
            "unit": "B/op",
            "extra": "588 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration - allocs/op",
            "value": 520564,
            "unit": "allocs/op",
            "extra": "588 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume",
            "value": 33826,
            "unit": "ns/op\t   21480 B/op\t     261 allocs/op",
            "extra": "378162 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume - ns/op",
            "value": 33826,
            "unit": "ns/op",
            "extra": "378162 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume - B/op",
            "value": 21480,
            "unit": "B/op",
            "extra": "378162 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume - allocs/op",
            "value": 261,
            "unit": "allocs/op",
            "extra": "378162 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "44274230+adrienaury@users.noreply.github.com",
            "name": "Adrien Aury",
            "username": "adrienaury"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "361995477c2d6094e061943bff6f567c8a0fc70d",
          "message": "chore: go1.23 and upgrade devcontainer (#335)",
          "timestamp": "2024-10-03T15:38:30+02:00",
          "tree_id": "7ed3e7f2c229a834b0a27f5833944ba839a81f21",
          "url": "https://github.com/CGI-FR/PIMO/commit/361995477c2d6094e061943bff6f567c8a0fc70d"
        },
        "date": 1727963340259,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkPimoRun",
            "value": 21334,
            "unit": "ns/op\t   16391 B/op\t     141 allocs/op",
            "extra": "562996 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRun - ns/op",
            "value": 21334,
            "unit": "ns/op",
            "extra": "562996 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRun - B/op",
            "value": 16391,
            "unit": "B/op",
            "extra": "562996 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRun - allocs/op",
            "value": 141,
            "unit": "allocs/op",
            "extra": "562996 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge",
            "value": 1234242,
            "unit": "ns/op\t  532017 B/op\t    1775 allocs/op",
            "extra": "8826 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge - ns/op",
            "value": 1234242,
            "unit": "ns/op",
            "extra": "8826 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge - B/op",
            "value": 532017,
            "unit": "B/op",
            "extra": "8826 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge - allocs/op",
            "value": 1775,
            "unit": "allocs/op",
            "extra": "8826 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration",
            "value": 96698577,
            "unit": "ns/op\t40877395 B/op\t  510674 allocs/op",
            "extra": "576 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration - ns/op",
            "value": 96698577,
            "unit": "ns/op",
            "extra": "576 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration - B/op",
            "value": 40877395,
            "unit": "B/op",
            "extra": "576 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration - allocs/op",
            "value": 510674,
            "unit": "allocs/op",
            "extra": "576 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume",
            "value": 33150,
            "unit": "ns/op\t   21571 B/op\t     261 allocs/op",
            "extra": "367749 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume - ns/op",
            "value": 33150,
            "unit": "ns/op",
            "extra": "367749 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume - B/op",
            "value": 21571,
            "unit": "B/op",
            "extra": "367749 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume - allocs/op",
            "value": 261,
            "unit": "allocs/op",
            "extra": "367749 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "44274230+adrienaury@users.noreply.github.com",
            "name": "Adrien Aury",
            "username": "adrienaury"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "261c1d44bba398522fecf51300a78579fc2113f1",
          "message": "feat: mock command (#336)\n\n* feat: setup mock command\r\n\r\n* feat: transform request to pimo dict\r\n\r\n* feat: wip! parse full url\r\n\r\n* feat: parse raw query\r\n\r\n* fix: url scheme, user, host are always empty\r\n\r\n* fix: backend host and user\r\n\r\n* fix: logs\r\n\r\n* feat: treat body as json if possible\r\n\r\n* feat: wip! response conversion\r\n\r\n* feat: wip! routes and mock package\r\n\r\n* feat: wip! processor\r\n\r\n* feat: wip! processor\r\n\r\n* feat: processor\r\n\r\n* feat: processor working\r\n\r\n* style: lint\r\n\r\n* feat: match path\r\n\r\n* feat: improve logging\r\n\r\n* feat: wip! captures\r\n\r\n* feat: captures done\r\n\r\n* style: fix lint\r\n\r\n* feat(mock): venom tests\r\n\r\n* feat(mock): changelog",
          "timestamp": "2024-11-13T16:32:14+01:00",
          "tree_id": "8c42e0ab29b56593e76d35a2ff57869b1ec755a0",
          "url": "https://github.com/CGI-FR/PIMO/commit/261c1d44bba398522fecf51300a78579fc2113f1"
        },
        "date": 1731512565505,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkPimoRun",
            "value": 20830,
            "unit": "ns/op\t   16410 B/op\t     141 allocs/op",
            "extra": "568120 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRun - ns/op",
            "value": 20830,
            "unit": "ns/op",
            "extra": "568120 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRun - B/op",
            "value": 16410,
            "unit": "B/op",
            "extra": "568120 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRun - allocs/op",
            "value": 141,
            "unit": "allocs/op",
            "extra": "568120 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge",
            "value": 1224284,
            "unit": "ns/op\t  531948 B/op\t    1775 allocs/op",
            "extra": "8896 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge - ns/op",
            "value": 1224284,
            "unit": "ns/op",
            "extra": "8896 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge - B/op",
            "value": 531948,
            "unit": "B/op",
            "extra": "8896 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge - allocs/op",
            "value": 1775,
            "unit": "allocs/op",
            "extra": "8896 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration",
            "value": 96995819,
            "unit": "ns/op\t41853427 B/op\t  522211 allocs/op",
            "extra": "590 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration - ns/op",
            "value": 96995819,
            "unit": "ns/op",
            "extra": "590 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration - B/op",
            "value": 41853427,
            "unit": "B/op",
            "extra": "590 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration - allocs/op",
            "value": 522211,
            "unit": "allocs/op",
            "extra": "590 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume",
            "value": 33131,
            "unit": "ns/op\t   21586 B/op\t     261 allocs/op",
            "extra": "366154 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume - ns/op",
            "value": 33131,
            "unit": "ns/op",
            "extra": "366154 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume - B/op",
            "value": 21586,
            "unit": "B/op",
            "extra": "366154 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume - allocs/op",
            "value": 261,
            "unit": "allocs/op",
            "extra": "366154 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "44274230+adrienaury@users.noreply.github.com",
            "name": "Adrien Aury",
            "username": "adrienaury"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "b963d251091b93f841bc1f04e03da76c0fe07488",
          "message": "feat: add time in json logs (#353)",
          "timestamp": "2024-11-18T17:00:58+01:00",
          "tree_id": "832e5f3f801bb666a0c9c47d89085e30d394c9bd",
          "url": "https://github.com/CGI-FR/PIMO/commit/b963d251091b93f841bc1f04e03da76c0fe07488"
        },
        "date": 1731946291093,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkPimoRun",
            "value": 21133,
            "unit": "ns/op\t   16410 B/op\t     141 allocs/op",
            "extra": "570206 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRun - ns/op",
            "value": 21133,
            "unit": "ns/op",
            "extra": "570206 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRun - B/op",
            "value": 16410,
            "unit": "B/op",
            "extra": "570206 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRun - allocs/op",
            "value": 141,
            "unit": "allocs/op",
            "extra": "570206 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge",
            "value": 1235399,
            "unit": "ns/op\t  532061 B/op\t    1775 allocs/op",
            "extra": "8755 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge - ns/op",
            "value": 1235399,
            "unit": "ns/op",
            "extra": "8755 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge - B/op",
            "value": 532061,
            "unit": "B/op",
            "extra": "8755 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge - allocs/op",
            "value": 1775,
            "unit": "allocs/op",
            "extra": "8755 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration",
            "value": 96238648,
            "unit": "ns/op\t41090811 B/op\t  513155 allocs/op",
            "extra": "579 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration - ns/op",
            "value": 96238648,
            "unit": "ns/op",
            "extra": "579 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration - B/op",
            "value": 41090811,
            "unit": "B/op",
            "extra": "579 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration - allocs/op",
            "value": 513155,
            "unit": "allocs/op",
            "extra": "579 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume",
            "value": 33820,
            "unit": "ns/op\t   21428 B/op\t     261 allocs/op",
            "extra": "359253 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume - ns/op",
            "value": 33820,
            "unit": "ns/op",
            "extra": "359253 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume - B/op",
            "value": 21428,
            "unit": "B/op",
            "extra": "359253 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume - allocs/op",
            "value": 261,
            "unit": "allocs/op",
            "extra": "359253 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "youen.peron@cgi.com",
            "name": "Youen Péron",
            "username": "youen"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "b1becd4f6b0690257f7b724ed3d485736c87c332",
          "message": "feat: parquet support (#334)\n\n* feat: read parquet file\r\n\r\n* feat: read all lines\r\n\r\n* feat: new parquet verb\r\n\r\n* Pending changes exported from your codespace\r\n\r\n* feat: parquet sink\r\n\r\n* feat: parquet reader with arrow\r\n\r\n* feat: parquet writer\r\n\r\n* fix: linter error\r\n\r\n* chore: fix devcontainer\r\n\r\n* docs: changelog and readme for parquet\r\n\r\n* fix: gosec exception\r\n\r\n* chore: fix lint timeout\r\n\r\n* fix: update wasm_exec.js\r\n\r\n* fix: pimo wasm\r\n\r\n* chore: goreleaser deprecated flag\r\n\r\n* fix: unsupported targets for parquet\r\n\r\n* docs: fix readme chapters\r\n\r\n* docs: mark parquet support as experimental feature\r\n\r\n---------\r\n\r\nCo-authored-by: Adrien Aury <44274230+adrienaury@users.noreply.github.com>",
          "timestamp": "2024-11-20T10:46:23+01:00",
          "tree_id": "9f9341817cc6a1999b2590cd0b0eb87850806302",
          "url": "https://github.com/CGI-FR/PIMO/commit/b1becd4f6b0690257f7b724ed3d485736c87c332"
        },
        "date": 1732096653260,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkPimoRun",
            "value": 21235,
            "unit": "ns/op\t   16392 B/op\t     141 allocs/op",
            "extra": "558471 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRun - ns/op",
            "value": 21235,
            "unit": "ns/op",
            "extra": "558471 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRun - B/op",
            "value": 16392,
            "unit": "B/op",
            "extra": "558471 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRun - allocs/op",
            "value": 141,
            "unit": "allocs/op",
            "extra": "558471 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge",
            "value": 1226366,
            "unit": "ns/op\t  532127 B/op\t    1775 allocs/op",
            "extra": "9360 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge - ns/op",
            "value": 1226366,
            "unit": "ns/op",
            "extra": "9360 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge - B/op",
            "value": 532127,
            "unit": "B/op",
            "extra": "9360 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge - allocs/op",
            "value": 1775,
            "unit": "allocs/op",
            "extra": "9360 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration",
            "value": 98306862,
            "unit": "ns/op\t42681774 B/op\t  532096 allocs/op",
            "extra": "602 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration - ns/op",
            "value": 98306862,
            "unit": "ns/op",
            "extra": "602 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration - B/op",
            "value": 42681774,
            "unit": "B/op",
            "extra": "602 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration - allocs/op",
            "value": 532096,
            "unit": "allocs/op",
            "extra": "602 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume",
            "value": 33695,
            "unit": "ns/op\t   21432 B/op\t     261 allocs/op",
            "extra": "358774 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume - ns/op",
            "value": 33695,
            "unit": "ns/op",
            "extra": "358774 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume - B/op",
            "value": 21432,
            "unit": "B/op",
            "extra": "358774 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume - allocs/op",
            "value": 261,
            "unit": "allocs/op",
            "extra": "358774 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "ea12cf4f70a9b53967130d5b554b7db630515e58",
          "message": "chore(deps): bump golang.org/x/text from 0.18.0 to 0.20.0 (#345)\n\nBumps [golang.org/x/text](https://github.com/golang/text) from 0.18.0 to 0.20.0.\r\n- [Release notes](https://github.com/golang/text/releases)\r\n- [Commits](https://github.com/golang/text/compare/v0.18.0...v0.20.0)\r\n\r\n---\r\nupdated-dependencies:\r\n- dependency-name: golang.org/x/text\r\n  dependency-type: direct:production\r\n  update-type: version-update:semver-minor\r\n...\r\n\r\nSigned-off-by: dependabot[bot] <support@github.com>\r\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2024-11-20T11:01:11+01:00",
          "tree_id": "3d40e5b8853f49097031eff924981610d1760ca9",
          "url": "https://github.com/CGI-FR/PIMO/commit/ea12cf4f70a9b53967130d5b554b7db630515e58"
        },
        "date": 1732097550383,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkPimoRun",
            "value": 21048,
            "unit": "ns/op\t   16391 B/op\t     141 allocs/op",
            "extra": "566967 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRun - ns/op",
            "value": 21048,
            "unit": "ns/op",
            "extra": "566967 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRun - B/op",
            "value": 16391,
            "unit": "B/op",
            "extra": "566967 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRun - allocs/op",
            "value": 141,
            "unit": "allocs/op",
            "extra": "566967 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge",
            "value": 1235875,
            "unit": "ns/op\t  532043 B/op\t    1775 allocs/op",
            "extra": "9292 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge - ns/op",
            "value": 1235875,
            "unit": "ns/op",
            "extra": "9292 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge - B/op",
            "value": 532043,
            "unit": "B/op",
            "extra": "9292 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge - allocs/op",
            "value": 1775,
            "unit": "allocs/op",
            "extra": "9292 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration",
            "value": 99853409,
            "unit": "ns/op\t42681177 B/op\t  532093 allocs/op",
            "extra": "602 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration - ns/op",
            "value": 99853409,
            "unit": "ns/op",
            "extra": "602 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration - B/op",
            "value": 42681177,
            "unit": "B/op",
            "extra": "602 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration - allocs/op",
            "value": 532093,
            "unit": "allocs/op",
            "extra": "602 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume",
            "value": 33696,
            "unit": "ns/op\t   21439 B/op\t     261 allocs/op",
            "extra": "357970 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume - ns/op",
            "value": 33696,
            "unit": "ns/op",
            "extra": "357970 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume - B/op",
            "value": 21439,
            "unit": "B/op",
            "extra": "357970 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume - allocs/op",
            "value": 261,
            "unit": "allocs/op",
            "extra": "357970 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "a1d2d7eecfc5dc28c032bae76e4339b1300914a4",
          "message": "chore(deps): bump golang.org/x/crypto from 0.27.0 to 0.29.0 (#346)\n\nBumps [golang.org/x/crypto](https://github.com/golang/crypto) from 0.27.0 to 0.29.0.\r\n- [Commits](https://github.com/golang/crypto/compare/v0.27.0...v0.29.0)\r\n\r\n---\r\nupdated-dependencies:\r\n- dependency-name: golang.org/x/crypto\r\n  dependency-type: direct:production\r\n  update-type: version-update:semver-minor\r\n...\r\n\r\nSigned-off-by: dependabot[bot] <support@github.com>\r\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2024-11-20T11:15:26+01:00",
          "tree_id": "0263aadc3dbe3f50e6cfea7ee41d336ed70d3b2f",
          "url": "https://github.com/CGI-FR/PIMO/commit/a1d2d7eecfc5dc28c032bae76e4339b1300914a4"
        },
        "date": 1732098403249,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkPimoRun",
            "value": 20706,
            "unit": "ns/op\t   16410 B/op\t     141 allocs/op",
            "extra": "571124 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRun - ns/op",
            "value": 20706,
            "unit": "ns/op",
            "extra": "571124 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRun - B/op",
            "value": 16410,
            "unit": "B/op",
            "extra": "571124 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRun - allocs/op",
            "value": 141,
            "unit": "allocs/op",
            "extra": "571124 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge",
            "value": 1229538,
            "unit": "ns/op\t  531988 B/op\t    1775 allocs/op",
            "extra": "9163 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge - ns/op",
            "value": 1229538,
            "unit": "ns/op",
            "extra": "9163 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge - B/op",
            "value": 531988,
            "unit": "B/op",
            "extra": "9163 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge - allocs/op",
            "value": 1775,
            "unit": "allocs/op",
            "extra": "9163 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration",
            "value": 98505950,
            "unit": "ns/op\t42200177 B/op\t  526333 allocs/op",
            "extra": "595 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration - ns/op",
            "value": 98505950,
            "unit": "ns/op",
            "extra": "595 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration - B/op",
            "value": 42200177,
            "unit": "B/op",
            "extra": "595 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration - allocs/op",
            "value": 526333,
            "unit": "allocs/op",
            "extra": "595 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume",
            "value": 34736,
            "unit": "ns/op\t   21496 B/op\t     261 allocs/op",
            "extra": "376425 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume - ns/op",
            "value": 34736,
            "unit": "ns/op",
            "extra": "376425 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume - B/op",
            "value": 21496,
            "unit": "B/op",
            "extra": "376425 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume - allocs/op",
            "value": 261,
            "unit": "allocs/op",
            "extra": "376425 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "ebcc298794bb48fa957bed4127d41974aa0f593b",
          "message": "chore(deps): bump google.golang.org/grpc from 1.49.0 to 1.56.3 (#354)\n\nBumps [google.golang.org/grpc](https://github.com/grpc/grpc-go) from 1.49.0 to 1.56.3.\r\n- [Release notes](https://github.com/grpc/grpc-go/releases)\r\n- [Commits](https://github.com/grpc/grpc-go/compare/v1.49.0...v1.56.3)\r\n\r\n---\r\nupdated-dependencies:\r\n- dependency-name: google.golang.org/grpc\r\n  dependency-type: indirect\r\n...\r\n\r\nSigned-off-by: dependabot[bot] <support@github.com>\r\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2024-11-20T11:30:59+01:00",
          "tree_id": "ff446f05439663fa30f7062b6b5c3d5c29ef00a2",
          "url": "https://github.com/CGI-FR/PIMO/commit/ebcc298794bb48fa957bed4127d41974aa0f593b"
        },
        "date": 1732099334832,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkPimoRun",
            "value": 20818,
            "unit": "ns/op\t   16391 B/op\t     141 allocs/op",
            "extra": "565135 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRun - ns/op",
            "value": 20818,
            "unit": "ns/op",
            "extra": "565135 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRun - B/op",
            "value": 16391,
            "unit": "B/op",
            "extra": "565135 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRun - allocs/op",
            "value": 141,
            "unit": "allocs/op",
            "extra": "565135 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge",
            "value": 1210477,
            "unit": "ns/op\t  531999 B/op\t    1775 allocs/op",
            "extra": "9626 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge - ns/op",
            "value": 1210477,
            "unit": "ns/op",
            "extra": "9626 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge - B/op",
            "value": 531999,
            "unit": "B/op",
            "extra": "9626 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge - allocs/op",
            "value": 1775,
            "unit": "allocs/op",
            "extra": "9626 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration",
            "value": 99909155,
            "unit": "ns/op\t43505065 B/op\t  541984 allocs/op",
            "extra": "614 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration - ns/op",
            "value": 99909155,
            "unit": "ns/op",
            "extra": "614 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration - B/op",
            "value": 43505065,
            "unit": "B/op",
            "extra": "614 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration - allocs/op",
            "value": 541984,
            "unit": "allocs/op",
            "extra": "614 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume",
            "value": 32548,
            "unit": "ns/op\t   21543 B/op\t     261 allocs/op",
            "extra": "371018 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume - ns/op",
            "value": 32548,
            "unit": "ns/op",
            "extra": "371018 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume - B/op",
            "value": 21543,
            "unit": "B/op",
            "extra": "371018 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume - allocs/op",
            "value": 261,
            "unit": "allocs/op",
            "extra": "371018 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "44274230+adrienaury@users.noreply.github.com",
            "name": "Adrien Aury",
            "username": "adrienaury"
          },
          "committer": {
            "email": "44274230+adrienaury@users.noreply.github.com",
            "name": "Adrien Aury",
            "username": "adrienaury"
          },
          "distinct": true,
          "id": "9f3ee2618b6b578c83fee71139bd660d167186bd",
          "message": "fix: mock command with log level below trace",
          "timestamp": "2024-11-20T12:31:27Z",
          "tree_id": "dfeb61d509c8c793df16159c0f642db353f84a9f",
          "url": "https://github.com/CGI-FR/PIMO/commit/9f3ee2618b6b578c83fee71139bd660d167186bd"
        },
        "date": 1732106588390,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkPimoRun",
            "value": 21289,
            "unit": "ns/op\t   16391 B/op\t     141 allocs/op",
            "extra": "566107 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRun - ns/op",
            "value": 21289,
            "unit": "ns/op",
            "extra": "566107 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRun - B/op",
            "value": 16391,
            "unit": "B/op",
            "extra": "566107 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRun - allocs/op",
            "value": 141,
            "unit": "allocs/op",
            "extra": "566107 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge",
            "value": 1239910,
            "unit": "ns/op\t  532004 B/op\t    1775 allocs/op",
            "extra": "8929 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge - ns/op",
            "value": 1239910,
            "unit": "ns/op",
            "extra": "8929 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge - B/op",
            "value": 532004,
            "unit": "B/op",
            "extra": "8929 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge - allocs/op",
            "value": 1775,
            "unit": "allocs/op",
            "extra": "8929 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration",
            "value": 96922385,
            "unit": "ns/op\t41299895 B/op\t  515627 allocs/op",
            "extra": "582 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration - ns/op",
            "value": 96922385,
            "unit": "ns/op",
            "extra": "582 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration - B/op",
            "value": 41299895,
            "unit": "B/op",
            "extra": "582 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration - allocs/op",
            "value": 515627,
            "unit": "allocs/op",
            "extra": "582 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume",
            "value": 32712,
            "unit": "ns/op\t   21411 B/op\t     261 allocs/op",
            "extra": "361148 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume - ns/op",
            "value": 32712,
            "unit": "ns/op",
            "extra": "361148 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume - B/op",
            "value": 21411,
            "unit": "B/op",
            "extra": "361148 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume - allocs/op",
            "value": 261,
            "unit": "allocs/op",
            "extra": "361148 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "42dbd04a275444a58812ad834f12b8cf8e355e3d",
          "message": "chore(deps): bump github.com/goccy/go-yaml from 1.12.0 to 1.14.3 (#352)\n\n* chore(deps): bump github.com/goccy/go-yaml from 1.12.0 to 1.14.3\r\n\r\nBumps [github.com/goccy/go-yaml](https://github.com/goccy/go-yaml) from 1.12.0 to 1.14.3.\r\n- [Release notes](https://github.com/goccy/go-yaml/releases)\r\n- [Changelog](https://github.com/goccy/go-yaml/blob/master/CHANGELOG.md)\r\n- [Commits](https://github.com/goccy/go-yaml/compare/v1.12.0...v1.14.3)\r\n\r\n---\r\nupdated-dependencies:\r\n- dependency-name: github.com/goccy/go-yaml\r\n  dependency-type: direct:production\r\n  update-type: version-update:semver-minor\r\n...\r\n\r\nSigned-off-by: dependabot[bot] <support@github.com>\r\n\r\n* chore: fallback to go yaml library\r\n\r\n* test: fix failing venom test\r\n\r\n* chore: revert back to go yaml library\r\n\r\n---------\r\n\r\nSigned-off-by: dependabot[bot] <support@github.com>\r\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>\r\nCo-authored-by: Adrien Aury <44274230+adrienaury@users.noreply.github.com>",
          "timestamp": "2024-11-26T14:55:21+01:00",
          "tree_id": "1fc75b2e6a2e90bd857aa7644ef4ead92ae1aaac",
          "url": "https://github.com/CGI-FR/PIMO/commit/42dbd04a275444a58812ad834f12b8cf8e355e3d"
        },
        "date": 1732630006331,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkPimoRun",
            "value": 21199,
            "unit": "ns/op\t   16391 B/op\t     141 allocs/op",
            "extra": "565954 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRun - ns/op",
            "value": 21199,
            "unit": "ns/op",
            "extra": "565954 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRun - B/op",
            "value": 16391,
            "unit": "B/op",
            "extra": "565954 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRun - allocs/op",
            "value": 141,
            "unit": "allocs/op",
            "extra": "565954 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge",
            "value": 1243228,
            "unit": "ns/op\t  532096 B/op\t    1775 allocs/op",
            "extra": "9132 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge - ns/op",
            "value": 1243228,
            "unit": "ns/op",
            "extra": "9132 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge - B/op",
            "value": 532096,
            "unit": "B/op",
            "extra": "9132 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge - allocs/op",
            "value": 1775,
            "unit": "allocs/op",
            "extra": "9132 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration",
            "value": 98515008,
            "unit": "ns/op\t41784520 B/op\t  521388 allocs/op",
            "extra": "589 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration - ns/op",
            "value": 98515008,
            "unit": "ns/op",
            "extra": "589 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration - B/op",
            "value": 41784520,
            "unit": "B/op",
            "extra": "589 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration - allocs/op",
            "value": 521388,
            "unit": "allocs/op",
            "extra": "589 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume",
            "value": 33539,
            "unit": "ns/op\t   21423 B/op\t     261 allocs/op",
            "extra": "359838 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume - ns/op",
            "value": 33539,
            "unit": "ns/op",
            "extra": "359838 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume - B/op",
            "value": 21423,
            "unit": "B/op",
            "extra": "359838 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume - allocs/op",
            "value": 261,
            "unit": "allocs/op",
            "extra": "359838 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "89424ebe06a31d5b31bd352c85e5a8413a1ac181",
          "message": "chore(deps): bump github.com/stretchr/testify from 1.9.0 to 1.10.0 (#355)\n\nBumps [github.com/stretchr/testify](https://github.com/stretchr/testify) from 1.9.0 to 1.10.0.\r\n- [Release notes](https://github.com/stretchr/testify/releases)\r\n- [Commits](https://github.com/stretchr/testify/compare/v1.9.0...v1.10.0)\r\n\r\n---\r\nupdated-dependencies:\r\n- dependency-name: github.com/stretchr/testify\r\n  dependency-type: direct:production\r\n  update-type: version-update:semver-minor\r\n...\r\n\r\nSigned-off-by: dependabot[bot] <support@github.com>\r\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2024-11-26T15:13:38+01:00",
          "tree_id": "5212d01471e25e62a0c7834135d25ce742c1096b",
          "url": "https://github.com/CGI-FR/PIMO/commit/89424ebe06a31d5b31bd352c85e5a8413a1ac181"
        },
        "date": 1732631492324,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkPimoRun",
            "value": 21032,
            "unit": "ns/op\t   16408 B/op\t     141 allocs/op",
            "extra": "580566 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRun - ns/op",
            "value": 21032,
            "unit": "ns/op",
            "extra": "580566 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRun - B/op",
            "value": 16408,
            "unit": "B/op",
            "extra": "580566 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRun - allocs/op",
            "value": 141,
            "unit": "allocs/op",
            "extra": "580566 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge",
            "value": 1228678,
            "unit": "ns/op\t  532042 B/op\t    1775 allocs/op",
            "extra": "8719 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge - ns/op",
            "value": 1228678,
            "unit": "ns/op",
            "extra": "8719 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge - B/op",
            "value": 532042,
            "unit": "B/op",
            "extra": "8719 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge - allocs/op",
            "value": 1775,
            "unit": "allocs/op",
            "extra": "8719 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration",
            "value": 98810203,
            "unit": "ns/op\t42681394 B/op\t  532095 allocs/op",
            "extra": "602 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration - ns/op",
            "value": 98810203,
            "unit": "ns/op",
            "extra": "602 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration - B/op",
            "value": 42681394,
            "unit": "B/op",
            "extra": "602 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration - allocs/op",
            "value": 532095,
            "unit": "allocs/op",
            "extra": "602 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume",
            "value": 32802,
            "unit": "ns/op\t   21619 B/op\t     261 allocs/op",
            "extra": "362581 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume - ns/op",
            "value": 32802,
            "unit": "ns/op",
            "extra": "362581 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume - B/op",
            "value": 21619,
            "unit": "B/op",
            "extra": "362581 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume - allocs/op",
            "value": 261,
            "unit": "allocs/op",
            "extra": "362581 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "4db6609c2c89efe4bb7b93a7770215f2212f2ac6",
          "message": "chore(deps): bump github.com/goccy/go-yaml from 1.14.3 to 1.15.1 (#356)\n\nBumps [github.com/goccy/go-yaml](https://github.com/goccy/go-yaml) from 1.14.3 to 1.15.1.\r\n- [Release notes](https://github.com/goccy/go-yaml/releases)\r\n- [Changelog](https://github.com/goccy/go-yaml/blob/master/CHANGELOG.md)\r\n- [Commits](https://github.com/goccy/go-yaml/compare/v1.14.3...v1.15.1)\r\n\r\n---\r\nupdated-dependencies:\r\n- dependency-name: github.com/goccy/go-yaml\r\n  dependency-type: direct:production\r\n  update-type: version-update:semver-minor\r\n...\r\n\r\nSigned-off-by: dependabot[bot] <support@github.com>\r\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2024-11-27T09:33:16+01:00",
          "tree_id": "c7782534f5ba163c5e667dc619584239b795b7ef",
          "url": "https://github.com/CGI-FR/PIMO/commit/4db6609c2c89efe4bb7b93a7770215f2212f2ac6"
        },
        "date": 1732697075114,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkPimoRun",
            "value": 20978,
            "unit": "ns/op\t   16410 B/op\t     141 allocs/op",
            "extra": "571516 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRun - ns/op",
            "value": 20978,
            "unit": "ns/op",
            "extra": "571516 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRun - B/op",
            "value": 16410,
            "unit": "B/op",
            "extra": "571516 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRun - allocs/op",
            "value": 141,
            "unit": "allocs/op",
            "extra": "571516 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge",
            "value": 1234024,
            "unit": "ns/op\t  532035 B/op\t    1775 allocs/op",
            "extra": "9328 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge - ns/op",
            "value": 1234024,
            "unit": "ns/op",
            "extra": "9328 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge - B/op",
            "value": 532035,
            "unit": "B/op",
            "extra": "9328 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge - allocs/op",
            "value": 1775,
            "unit": "allocs/op",
            "extra": "9328 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration",
            "value": 99247458,
            "unit": "ns/op\t42682765 B/op\t  532098 allocs/op",
            "extra": "602 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration - ns/op",
            "value": 99247458,
            "unit": "ns/op",
            "extra": "602 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration - B/op",
            "value": 42682765,
            "unit": "B/op",
            "extra": "602 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration - allocs/op",
            "value": 532098,
            "unit": "allocs/op",
            "extra": "602 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume",
            "value": 33730,
            "unit": "ns/op\t   21579 B/op\t     261 allocs/op",
            "extra": "367003 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume - ns/op",
            "value": 33730,
            "unit": "ns/op",
            "extra": "367003 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume - B/op",
            "value": 21579,
            "unit": "B/op",
            "extra": "367003 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume - allocs/op",
            "value": 261,
            "unit": "allocs/op",
            "extra": "367003 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "b3ec4ca0d3888737d02528034fdd6468b7988e24",
          "message": "chore(deps): bump github.com/goccy/go-yaml from 1.15.1 to 1.15.5 (#359)\n\nBumps [github.com/goccy/go-yaml](https://github.com/goccy/go-yaml) from 1.15.1 to 1.15.5.\r\n- [Release notes](https://github.com/goccy/go-yaml/releases)\r\n- [Changelog](https://github.com/goccy/go-yaml/blob/master/CHANGELOG.md)\r\n- [Commits](https://github.com/goccy/go-yaml/compare/v1.15.1...v1.15.5)\r\n\r\n---\r\nupdated-dependencies:\r\n- dependency-name: github.com/goccy/go-yaml\r\n  dependency-type: direct:production\r\n  update-type: version-update:semver-patch\r\n...\r\n\r\nSigned-off-by: dependabot[bot] <support@github.com>\r\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2024-12-02T09:52:04+01:00",
          "tree_id": "874ad2f62ca7a234522d98b5fe359b45be6ab3c9",
          "url": "https://github.com/CGI-FR/PIMO/commit/b3ec4ca0d3888737d02528034fdd6468b7988e24"
        },
        "date": 1733130207357,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkPimoRun",
            "value": 20924,
            "unit": "ns/op\t   16410 B/op\t     141 allocs/op",
            "extra": "571582 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRun - ns/op",
            "value": 20924,
            "unit": "ns/op",
            "extra": "571582 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRun - B/op",
            "value": 16410,
            "unit": "B/op",
            "extra": "571582 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRun - allocs/op",
            "value": 141,
            "unit": "allocs/op",
            "extra": "571582 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge",
            "value": 1226879,
            "unit": "ns/op\t  532087 B/op\t    1775 allocs/op",
            "extra": "8842 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge - ns/op",
            "value": 1226879,
            "unit": "ns/op",
            "extra": "8842 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge - B/op",
            "value": 532087,
            "unit": "B/op",
            "extra": "8842 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge - allocs/op",
            "value": 1775,
            "unit": "allocs/op",
            "extra": "8842 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration",
            "value": 97229466,
            "unit": "ns/op\t41715343 B/op\t  520565 allocs/op",
            "extra": "588 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration - ns/op",
            "value": 97229466,
            "unit": "ns/op",
            "extra": "588 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration - B/op",
            "value": 41715343,
            "unit": "B/op",
            "extra": "588 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration - allocs/op",
            "value": 520565,
            "unit": "allocs/op",
            "extra": "588 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume",
            "value": 33722,
            "unit": "ns/op\t   21446 B/op\t     261 allocs/op",
            "extra": "382300 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume - ns/op",
            "value": 33722,
            "unit": "ns/op",
            "extra": "382300 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume - B/op",
            "value": 21446,
            "unit": "B/op",
            "extra": "382300 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume - allocs/op",
            "value": 261,
            "unit": "allocs/op",
            "extra": "382300 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "23433b25bbf4a394d46a6663219df5aeb571188c",
          "message": "chore(deps): bump github.com/goccy/go-yaml from 1.15.5 to 1.15.6 (#360)\n\nBumps [github.com/goccy/go-yaml](https://github.com/goccy/go-yaml) from 1.15.5 to 1.15.6.\n- [Release notes](https://github.com/goccy/go-yaml/releases)\n- [Changelog](https://github.com/goccy/go-yaml/blob/master/CHANGELOG.md)\n- [Commits](https://github.com/goccy/go-yaml/compare/v1.15.5...v1.15.6)\n\n---\nupdated-dependencies:\n- dependency-name: github.com/goccy/go-yaml\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2024-12-05T09:32:12+01:00",
          "tree_id": "f42976a215ac0dd194fd2e8c567615c4d20aab19",
          "url": "https://github.com/CGI-FR/PIMO/commit/23433b25bbf4a394d46a6663219df5aeb571188c"
        },
        "date": 1733388224407,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkPimoRun",
            "value": 21659,
            "unit": "ns/op\t   16410 B/op\t     141 allocs/op",
            "extra": "569505 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRun - ns/op",
            "value": 21659,
            "unit": "ns/op",
            "extra": "569505 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRun - B/op",
            "value": 16410,
            "unit": "B/op",
            "extra": "569505 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRun - allocs/op",
            "value": 141,
            "unit": "allocs/op",
            "extra": "569505 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge",
            "value": 1245816,
            "unit": "ns/op\t  532027 B/op\t    1775 allocs/op",
            "extra": "9230 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge - ns/op",
            "value": 1245816,
            "unit": "ns/op",
            "extra": "9230 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge - B/op",
            "value": 532027,
            "unit": "B/op",
            "extra": "9230 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge - allocs/op",
            "value": 1775,
            "unit": "allocs/op",
            "extra": "9230 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration",
            "value": 95242562,
            "unit": "ns/op\t40320642 B/op\t  504091 allocs/op",
            "extra": "568 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration - ns/op",
            "value": 95242562,
            "unit": "ns/op",
            "extra": "568 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration - B/op",
            "value": 40320642,
            "unit": "B/op",
            "extra": "568 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration - allocs/op",
            "value": 504091,
            "unit": "allocs/op",
            "extra": "568 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume",
            "value": 35130,
            "unit": "ns/op\t   21606 B/op\t     261 allocs/op",
            "extra": "363950 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume - ns/op",
            "value": 35130,
            "unit": "ns/op",
            "extra": "363950 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume - B/op",
            "value": 21606,
            "unit": "B/op",
            "extra": "363950 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume - allocs/op",
            "value": 261,
            "unit": "allocs/op",
            "extra": "363950 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "1a296896b91f9ba818b11127a5e4c3cfa2b36762",
          "message": "chore(deps): bump golang.org/x/crypto from 0.29.0 to 0.30.0 (#361)\n\nBumps [golang.org/x/crypto](https://github.com/golang/crypto) from 0.29.0 to 0.30.0.\n- [Commits](https://github.com/golang/crypto/compare/v0.29.0...v0.30.0)\n\n---\nupdated-dependencies:\n- dependency-name: golang.org/x/crypto\n  dependency-type: direct:production\n  update-type: version-update:semver-minor\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2024-12-05T10:07:07+01:00",
          "tree_id": "f359f9e84a54fc90ae21138d076cecda2a60e36d",
          "url": "https://github.com/CGI-FR/PIMO/commit/1a296896b91f9ba818b11127a5e4c3cfa2b36762"
        },
        "date": 1733390311347,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkPimoRun",
            "value": 21567,
            "unit": "ns/op\t   16391 B/op\t     141 allocs/op",
            "extra": "565520 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRun - ns/op",
            "value": 21567,
            "unit": "ns/op",
            "extra": "565520 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRun - B/op",
            "value": 16391,
            "unit": "B/op",
            "extra": "565520 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRun - allocs/op",
            "value": 141,
            "unit": "allocs/op",
            "extra": "565520 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge",
            "value": 1250385,
            "unit": "ns/op\t  532105 B/op\t    1775 allocs/op",
            "extra": "8776 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge - ns/op",
            "value": 1250385,
            "unit": "ns/op",
            "extra": "8776 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge - B/op",
            "value": 532105,
            "unit": "B/op",
            "extra": "8776 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge - allocs/op",
            "value": 1775,
            "unit": "allocs/op",
            "extra": "8776 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration",
            "value": 92917539,
            "unit": "ns/op\t39342559 B/op\t  491739 allocs/op",
            "extra": "553 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration - ns/op",
            "value": 92917539,
            "unit": "ns/op",
            "extra": "553 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration - B/op",
            "value": 39342559,
            "unit": "B/op",
            "extra": "553 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration - allocs/op",
            "value": 491739,
            "unit": "allocs/op",
            "extra": "553 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume",
            "value": 33633,
            "unit": "ns/op\t   21601 B/op\t     261 allocs/op",
            "extra": "364472 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume - ns/op",
            "value": 33633,
            "unit": "ns/op",
            "extra": "364472 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume - B/op",
            "value": 21601,
            "unit": "B/op",
            "extra": "364472 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume - allocs/op",
            "value": 261,
            "unit": "allocs/op",
            "extra": "364472 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "be2148b83058781cc101fbd8e85158fbe618c162",
          "message": "chore(deps): bump github.com/labstack/echo/v4 from 4.12.0 to 4.13.0 (#362)\n\nBumps [github.com/labstack/echo/v4](https://github.com/labstack/echo) from 4.12.0 to 4.13.0.\n- [Release notes](https://github.com/labstack/echo/releases)\n- [Changelog](https://github.com/labstack/echo/blob/master/CHANGELOG.md)\n- [Commits](https://github.com/labstack/echo/compare/v4.12.0...v4.13.0)\n\n---\nupdated-dependencies:\n- dependency-name: github.com/labstack/echo/v4\n  dependency-type: direct:production\n  update-type: version-update:semver-minor\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2024-12-05T10:32:55+01:00",
          "tree_id": "7cce203a151bef0c72f0e94ce767ca36032e263c",
          "url": "https://github.com/CGI-FR/PIMO/commit/be2148b83058781cc101fbd8e85158fbe618c162"
        },
        "date": 1733391857058,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkPimoRun",
            "value": 21277,
            "unit": "ns/op\t   16391 B/op\t     141 allocs/op",
            "extra": "561427 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRun - ns/op",
            "value": 21277,
            "unit": "ns/op",
            "extra": "561427 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRun - B/op",
            "value": 16391,
            "unit": "B/op",
            "extra": "561427 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRun - allocs/op",
            "value": 141,
            "unit": "allocs/op",
            "extra": "561427 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge",
            "value": 1236436,
            "unit": "ns/op\t  532069 B/op\t    1775 allocs/op",
            "extra": "9326 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge - ns/op",
            "value": 1236436,
            "unit": "ns/op",
            "extra": "9326 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge - B/op",
            "value": 532069,
            "unit": "B/op",
            "extra": "9326 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge - allocs/op",
            "value": 1775,
            "unit": "allocs/op",
            "extra": "9326 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration",
            "value": 100137195,
            "unit": "ns/op\t42545445 B/op\t  530452 allocs/op",
            "extra": "600 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration - ns/op",
            "value": 100137195,
            "unit": "ns/op",
            "extra": "600 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration - B/op",
            "value": 42545445,
            "unit": "B/op",
            "extra": "600 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration - allocs/op",
            "value": 530452,
            "unit": "allocs/op",
            "extra": "600 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume",
            "value": 33456,
            "unit": "ns/op\t   21520 B/op\t     261 allocs/op",
            "extra": "373647 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume - ns/op",
            "value": 33456,
            "unit": "ns/op",
            "extra": "373647 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume - B/op",
            "value": 21520,
            "unit": "B/op",
            "extra": "373647 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume - allocs/op",
            "value": 261,
            "unit": "allocs/op",
            "extra": "373647 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "23e9514fd367581e6df1a61338ddd2ed1dced0cb",
          "message": "chore(deps): bump github.com/goccy/go-yaml from 1.15.6 to 1.15.7 (#364)\n\nBumps [github.com/goccy/go-yaml](https://github.com/goccy/go-yaml) from 1.15.6 to 1.15.7.\n- [Release notes](https://github.com/goccy/go-yaml/releases)\n- [Changelog](https://github.com/goccy/go-yaml/blob/master/CHANGELOG.md)\n- [Commits](https://github.com/goccy/go-yaml/compare/v1.15.6...v1.15.7)\n\n---\nupdated-dependencies:\n- dependency-name: github.com/goccy/go-yaml\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2024-12-06T23:40:49+01:00",
          "tree_id": "1546df48af6bbeef0801c80a8265ca13c0c7d5f8",
          "url": "https://github.com/CGI-FR/PIMO/commit/23e9514fd367581e6df1a61338ddd2ed1dced0cb"
        },
        "date": 1733525529408,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkPimoRun",
            "value": 21345,
            "unit": "ns/op\t   16391 B/op\t     141 allocs/op",
            "extra": "564898 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRun - ns/op",
            "value": 21345,
            "unit": "ns/op",
            "extra": "564898 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRun - B/op",
            "value": 16391,
            "unit": "B/op",
            "extra": "564898 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRun - allocs/op",
            "value": 141,
            "unit": "allocs/op",
            "extra": "564898 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge",
            "value": 1233304,
            "unit": "ns/op\t  531985 B/op\t    1775 allocs/op",
            "extra": "9238 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge - ns/op",
            "value": 1233304,
            "unit": "ns/op",
            "extra": "9238 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge - B/op",
            "value": 531985,
            "unit": "B/op",
            "extra": "9238 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge - allocs/op",
            "value": 1775,
            "unit": "allocs/op",
            "extra": "9238 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration",
            "value": 98417922,
            "unit": "ns/op\t42201473 B/op\t  526338 allocs/op",
            "extra": "595 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration - ns/op",
            "value": 98417922,
            "unit": "ns/op",
            "extra": "595 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration - B/op",
            "value": 42201473,
            "unit": "B/op",
            "extra": "595 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration - allocs/op",
            "value": 526338,
            "unit": "allocs/op",
            "extra": "595 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume",
            "value": 33146,
            "unit": "ns/op\t   21595 B/op\t     261 allocs/op",
            "extra": "365101 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume - ns/op",
            "value": 33146,
            "unit": "ns/op",
            "extra": "365101 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume - B/op",
            "value": 21595,
            "unit": "B/op",
            "extra": "365101 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume - allocs/op",
            "value": 261,
            "unit": "allocs/op",
            "extra": "365101 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "f0141fbd6b9ac6038834bb5a215d8f02070ebef6",
          "message": "chore(deps): bump golang.org/x/crypto from 0.30.0 to 0.31.0 (#366)\n\nBumps [golang.org/x/crypto](https://github.com/golang/crypto) from 0.30.0 to 0.31.0.\r\n- [Commits](https://github.com/golang/crypto/compare/v0.30.0...v0.31.0)\r\n\r\n---\r\nupdated-dependencies:\r\n- dependency-name: golang.org/x/crypto\r\n  dependency-type: direct:production\r\n  update-type: version-update:semver-minor\r\n...\r\n\r\nSigned-off-by: dependabot[bot] <support@github.com>\r\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2024-12-12T07:09:48+01:00",
          "tree_id": "628af23dcbe0fd57c2ebfb7d37b594e87f5f35a4",
          "url": "https://github.com/CGI-FR/PIMO/commit/f0141fbd6b9ac6038834bb5a215d8f02070ebef6"
        },
        "date": 1733984464564,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkPimoRun",
            "value": 20943,
            "unit": "ns/op\t   16409 B/op\t     141 allocs/op",
            "extra": "575964 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRun - ns/op",
            "value": 20943,
            "unit": "ns/op",
            "extra": "575964 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRun - B/op",
            "value": 16409,
            "unit": "B/op",
            "extra": "575964 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRun - allocs/op",
            "value": 141,
            "unit": "allocs/op",
            "extra": "575964 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge",
            "value": 1233957,
            "unit": "ns/op\t  532025 B/op\t    1776 allocs/op",
            "extra": "9268 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge - ns/op",
            "value": 1233957,
            "unit": "ns/op",
            "extra": "9268 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge - B/op",
            "value": 532025,
            "unit": "B/op",
            "extra": "9268 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge - allocs/op",
            "value": 1776,
            "unit": "allocs/op",
            "extra": "9268 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration",
            "value": 97684211,
            "unit": "ns/op\t42129633 B/op\t  525504 allocs/op",
            "extra": "594 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration - ns/op",
            "value": 97684211,
            "unit": "ns/op",
            "extra": "594 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration - B/op",
            "value": 42129633,
            "unit": "B/op",
            "extra": "594 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration - allocs/op",
            "value": 525504,
            "unit": "allocs/op",
            "extra": "594 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume",
            "value": 33587,
            "unit": "ns/op\t   21481 B/op\t     261 allocs/op",
            "extra": "378186 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume - ns/op",
            "value": 33587,
            "unit": "ns/op",
            "extra": "378186 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume - B/op",
            "value": 21481,
            "unit": "B/op",
            "extra": "378186 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume - allocs/op",
            "value": 261,
            "unit": "allocs/op",
            "extra": "378186 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "37cd64ba214f2e47bdc0a9755c6e91f0239aaf9b",
          "message": "chore(deps): bump github.com/goccy/go-yaml from 1.15.7 to 1.15.9 (#371)\n\nBumps [github.com/goccy/go-yaml](https://github.com/goccy/go-yaml) from 1.15.7 to 1.15.9.\n- [Release notes](https://github.com/goccy/go-yaml/releases)\n- [Changelog](https://github.com/goccy/go-yaml/blob/master/CHANGELOG.md)\n- [Commits](https://github.com/goccy/go-yaml/compare/v1.15.7...v1.15.9)\n\n---\nupdated-dependencies:\n- dependency-name: github.com/goccy/go-yaml\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2024-12-13T07:29:16+01:00",
          "tree_id": "2706a321f70662b9697e2a29fe8fc0afb093de37",
          "url": "https://github.com/CGI-FR/PIMO/commit/37cd64ba214f2e47bdc0a9755c6e91f0239aaf9b"
        },
        "date": 1734072032649,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkPimoRun",
            "value": 21102,
            "unit": "ns/op\t   16392 B/op\t     141 allocs/op",
            "extra": "555612 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRun - ns/op",
            "value": 21102,
            "unit": "ns/op",
            "extra": "555612 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRun - B/op",
            "value": 16392,
            "unit": "B/op",
            "extra": "555612 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRun - allocs/op",
            "value": 141,
            "unit": "allocs/op",
            "extra": "555612 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge",
            "value": 1232614,
            "unit": "ns/op\t  531987 B/op\t    1775 allocs/op",
            "extra": "9336 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge - ns/op",
            "value": 1232614,
            "unit": "ns/op",
            "extra": "9336 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge - B/op",
            "value": 531987,
            "unit": "B/op",
            "extra": "9336 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge - allocs/op",
            "value": 1775,
            "unit": "allocs/op",
            "extra": "9336 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration",
            "value": 96579262,
            "unit": "ns/op\t41300059 B/op\t  515627 allocs/op",
            "extra": "582 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration - ns/op",
            "value": 96579262,
            "unit": "ns/op",
            "extra": "582 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration - B/op",
            "value": 41300059,
            "unit": "B/op",
            "extra": "582 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration - allocs/op",
            "value": 515627,
            "unit": "allocs/op",
            "extra": "582 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume",
            "value": 34046,
            "unit": "ns/op\t   21618 B/op\t     261 allocs/op",
            "extra": "362634 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume - ns/op",
            "value": 34046,
            "unit": "ns/op",
            "extra": "362634 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume - B/op",
            "value": 21618,
            "unit": "B/op",
            "extra": "362634 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume - allocs/op",
            "value": 261,
            "unit": "allocs/op",
            "extra": "362634 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "6714881d7e9f9094d0aa8862093c44b326f05ca0",
          "message": "chore(deps): bump github.com/goccy/go-json from 0.10.3 to 0.10.4 (#368)\n\nBumps [github.com/goccy/go-json](https://github.com/goccy/go-json) from 0.10.3 to 0.10.4.\n- [Release notes](https://github.com/goccy/go-json/releases)\n- [Changelog](https://github.com/goccy/go-json/blob/master/CHANGELOG.md)\n- [Commits](https://github.com/goccy/go-json/compare/v0.10.3...v0.10.4)\n\n---\nupdated-dependencies:\n- dependency-name: github.com/goccy/go-json\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2024-12-14T09:15:28+01:00",
          "tree_id": "c9740e8a51ea8620e380fa10d4634cd2fc4be700",
          "url": "https://github.com/CGI-FR/PIMO/commit/6714881d7e9f9094d0aa8862093c44b326f05ca0"
        },
        "date": 1734164807432,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkPimoRun",
            "value": 21175,
            "unit": "ns/op\t   16392 B/op\t     141 allocs/op",
            "extra": "554827 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRun - ns/op",
            "value": 21175,
            "unit": "ns/op",
            "extra": "554827 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRun - B/op",
            "value": 16392,
            "unit": "B/op",
            "extra": "554827 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRun - allocs/op",
            "value": 141,
            "unit": "allocs/op",
            "extra": "554827 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge",
            "value": 1238928,
            "unit": "ns/op\t  532102 B/op\t    1775 allocs/op",
            "extra": "8784 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge - ns/op",
            "value": 1238928,
            "unit": "ns/op",
            "extra": "8784 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge - B/op",
            "value": 532102,
            "unit": "B/op",
            "extra": "8784 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge - allocs/op",
            "value": 1775,
            "unit": "allocs/op",
            "extra": "8784 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration",
            "value": 96020484,
            "unit": "ns/op\t40880103 B/op\t  510686 allocs/op",
            "extra": "576 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration - ns/op",
            "value": 96020484,
            "unit": "ns/op",
            "extra": "576 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration - B/op",
            "value": 40880103,
            "unit": "B/op",
            "extra": "576 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration - allocs/op",
            "value": 510686,
            "unit": "allocs/op",
            "extra": "576 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume",
            "value": 34323,
            "unit": "ns/op\t   21436 B/op\t     261 allocs/op",
            "extra": "358261 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume - ns/op",
            "value": 34323,
            "unit": "ns/op",
            "extra": "358261 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume - B/op",
            "value": 21436,
            "unit": "B/op",
            "extra": "358261 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume - allocs/op",
            "value": 261,
            "unit": "allocs/op",
            "extra": "358261 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "be140a374c657518adeaa58c23de6f7f38ae06cb",
          "message": "chore(deps): bump github.com/labstack/echo/v4 from 4.13.0 to 4.13.2 (#370)\n\nBumps [github.com/labstack/echo/v4](https://github.com/labstack/echo) from 4.13.0 to 4.13.2.\n- [Release notes](https://github.com/labstack/echo/releases)\n- [Changelog](https://github.com/labstack/echo/blob/master/CHANGELOG.md)\n- [Commits](https://github.com/labstack/echo/compare/v4.13.0...v4.13.2)\n\n---\nupdated-dependencies:\n- dependency-name: github.com/labstack/echo/v4\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2024-12-16T09:45:47+01:00",
          "tree_id": "ad3ef71cdd2dd21a94ea06bc00e7d637769e3bee",
          "url": "https://github.com/CGI-FR/PIMO/commit/be140a374c657518adeaa58c23de6f7f38ae06cb"
        },
        "date": 1734339431821,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkPimoRun",
            "value": 21565,
            "unit": "ns/op\t   16391 B/op\t     141 allocs/op",
            "extra": "563138 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRun - ns/op",
            "value": 21565,
            "unit": "ns/op",
            "extra": "563138 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRun - B/op",
            "value": 16391,
            "unit": "B/op",
            "extra": "563138 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRun - allocs/op",
            "value": 141,
            "unit": "allocs/op",
            "extra": "563138 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge",
            "value": 1235910,
            "unit": "ns/op\t  532102 B/op\t    1776 allocs/op",
            "extra": "8802 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge - ns/op",
            "value": 1235910,
            "unit": "ns/op",
            "extra": "8802 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge - B/op",
            "value": 532102,
            "unit": "B/op",
            "extra": "8802 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge - allocs/op",
            "value": 1776,
            "unit": "allocs/op",
            "extra": "8802 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration",
            "value": 98451318,
            "unit": "ns/op\t41854585 B/op\t  522215 allocs/op",
            "extra": "590 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration - ns/op",
            "value": 98451318,
            "unit": "ns/op",
            "extra": "590 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration - B/op",
            "value": 41854585,
            "unit": "B/op",
            "extra": "590 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration - allocs/op",
            "value": 522215,
            "unit": "allocs/op",
            "extra": "590 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume",
            "value": 34232,
            "unit": "ns/op\t   21601 B/op\t     261 allocs/op",
            "extra": "364500 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume - ns/op",
            "value": 34232,
            "unit": "ns/op",
            "extra": "364500 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume - B/op",
            "value": 21601,
            "unit": "B/op",
            "extra": "364500 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume - allocs/op",
            "value": 261,
            "unit": "allocs/op",
            "extra": "364500 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "45d792ced8a96659ec87ae34fcb0b49ac208079b",
          "message": "chore(deps): bump github.com/goccy/go-yaml from 1.15.9 to 1.15.10 (#372)\n\nBumps [github.com/goccy/go-yaml](https://github.com/goccy/go-yaml) from 1.15.9 to 1.15.10.\n- [Release notes](https://github.com/goccy/go-yaml/releases)\n- [Changelog](https://github.com/goccy/go-yaml/blob/master/CHANGELOG.md)\n- [Commits](https://github.com/goccy/go-yaml/compare/v1.15.9...v1.15.10)\n\n---\nupdated-dependencies:\n- dependency-name: github.com/goccy/go-yaml\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2024-12-16T09:58:57+01:00",
          "tree_id": "1a2fe20ef5cda09239b7b06b2544cf5e20b840c8",
          "url": "https://github.com/CGI-FR/PIMO/commit/45d792ced8a96659ec87ae34fcb0b49ac208079b"
        },
        "date": 1734340217041,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkPimoRun",
            "value": 21339,
            "unit": "ns/op\t   16411 B/op\t     141 allocs/op",
            "extra": "567382 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRun - ns/op",
            "value": 21339,
            "unit": "ns/op",
            "extra": "567382 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRun - B/op",
            "value": 16411,
            "unit": "B/op",
            "extra": "567382 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRun - allocs/op",
            "value": 141,
            "unit": "allocs/op",
            "extra": "567382 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge",
            "value": 1234709,
            "unit": "ns/op\t  532064 B/op\t    1775 allocs/op",
            "extra": "9043 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge - ns/op",
            "value": 1234709,
            "unit": "ns/op",
            "extra": "9043 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge - B/op",
            "value": 532064,
            "unit": "B/op",
            "extra": "9043 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge - allocs/op",
            "value": 1775,
            "unit": "allocs/op",
            "extra": "9043 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration",
            "value": 97330662,
            "unit": "ns/op\t41576907 B/op\t  518918 allocs/op",
            "extra": "586 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration - ns/op",
            "value": 97330662,
            "unit": "ns/op",
            "extra": "586 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration - B/op",
            "value": 41576907,
            "unit": "B/op",
            "extra": "586 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration - allocs/op",
            "value": 518918,
            "unit": "allocs/op",
            "extra": "586 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume",
            "value": 33993,
            "unit": "ns/op\t   21571 B/op\t     261 allocs/op",
            "extra": "367778 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume - ns/op",
            "value": 33993,
            "unit": "ns/op",
            "extra": "367778 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume - B/op",
            "value": 21571,
            "unit": "B/op",
            "extra": "367778 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume - allocs/op",
            "value": 261,
            "unit": "allocs/op",
            "extra": "367778 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "44274230+adrienaury@users.noreply.github.com",
            "name": "Adrien Aury",
            "username": "adrienaury"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "9f2b02d507439757710bfe1c7d5379c38aa470b9",
          "message": "feat: add mask apply + fix read json body (#373)\n\n* fix(mock): read JSON body\n\n* feat(apply): add mask apply",
          "timestamp": "2024-12-16T16:41:13+01:00",
          "tree_id": "8265804c52273e23c3c8b1723e830a45a6a354dd",
          "url": "https://github.com/CGI-FR/PIMO/commit/9f2b02d507439757710bfe1c7d5379c38aa470b9"
        },
        "date": 1734364353118,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkPimoRun",
            "value": 21564,
            "unit": "ns/op\t   16392 B/op\t     141 allocs/op",
            "extra": "555650 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRun - ns/op",
            "value": 21564,
            "unit": "ns/op",
            "extra": "555650 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRun - B/op",
            "value": 16392,
            "unit": "B/op",
            "extra": "555650 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRun - allocs/op",
            "value": 141,
            "unit": "allocs/op",
            "extra": "555650 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge",
            "value": 1243118,
            "unit": "ns/op\t  532152 B/op\t    1775 allocs/op",
            "extra": "9038 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge - ns/op",
            "value": 1243118,
            "unit": "ns/op",
            "extra": "9038 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge - B/op",
            "value": 532152,
            "unit": "B/op",
            "extra": "9038 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge - allocs/op",
            "value": 1775,
            "unit": "allocs/op",
            "extra": "9038 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration",
            "value": 98452098,
            "unit": "ns/op\t41991450 B/op\t  523855 allocs/op",
            "extra": "592 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration - ns/op",
            "value": 98452098,
            "unit": "ns/op",
            "extra": "592 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration - B/op",
            "value": 41991450,
            "unit": "B/op",
            "extra": "592 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration - allocs/op",
            "value": 523855,
            "unit": "allocs/op",
            "extra": "592 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume",
            "value": 33644,
            "unit": "ns/op\t   21489 B/op\t     261 allocs/op",
            "extra": "377190 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume - ns/op",
            "value": 33644,
            "unit": "ns/op",
            "extra": "377190 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume - B/op",
            "value": 21489,
            "unit": "B/op",
            "extra": "377190 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume - allocs/op",
            "value": 261,
            "unit": "allocs/op",
            "extra": "377190 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "8d6f4261528e3f2bcd276c7269a3bda64f399fb5",
          "message": "chore(deps): bump github.com/goccy/go-yaml from 1.15.10 to 1.15.11 (#374)\n\nBumps [github.com/goccy/go-yaml](https://github.com/goccy/go-yaml) from 1.15.10 to 1.15.11.\n- [Release notes](https://github.com/goccy/go-yaml/releases)\n- [Changelog](https://github.com/goccy/go-yaml/blob/master/CHANGELOG.md)\n- [Commits](https://github.com/goccy/go-yaml/compare/v1.15.10...v1.15.11)\n\n---\nupdated-dependencies:\n- dependency-name: github.com/goccy/go-yaml\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2024-12-18T09:10:28+01:00",
          "tree_id": "61fc4cf06c321f527dc4436aa1a6f5579df03796",
          "url": "https://github.com/CGI-FR/PIMO/commit/8d6f4261528e3f2bcd276c7269a3bda64f399fb5"
        },
        "date": 1734510109539,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkPimoRun",
            "value": 21484,
            "unit": "ns/op\t   16392 B/op\t     141 allocs/op",
            "extra": "558789 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRun - ns/op",
            "value": 21484,
            "unit": "ns/op",
            "extra": "558789 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRun - B/op",
            "value": 16392,
            "unit": "B/op",
            "extra": "558789 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRun - allocs/op",
            "value": 141,
            "unit": "allocs/op",
            "extra": "558789 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge",
            "value": 1242897,
            "unit": "ns/op\t  531967 B/op\t    1775 allocs/op",
            "extra": "9002 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge - ns/op",
            "value": 1242897,
            "unit": "ns/op",
            "extra": "9002 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge - B/op",
            "value": 531967,
            "unit": "B/op",
            "extra": "9002 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge - allocs/op",
            "value": 1775,
            "unit": "allocs/op",
            "extra": "9002 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration",
            "value": 97163669,
            "unit": "ns/op\t41507938 B/op\t  518096 allocs/op",
            "extra": "585 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration - ns/op",
            "value": 97163669,
            "unit": "ns/op",
            "extra": "585 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration - B/op",
            "value": 41507938,
            "unit": "B/op",
            "extra": "585 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration - allocs/op",
            "value": 518096,
            "unit": "allocs/op",
            "extra": "585 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume",
            "value": 34251,
            "unit": "ns/op\t   21587 B/op\t     261 allocs/op",
            "extra": "366085 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume - ns/op",
            "value": 34251,
            "unit": "ns/op",
            "extra": "366085 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume - B/op",
            "value": 21587,
            "unit": "B/op",
            "extra": "366085 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume - allocs/op",
            "value": 261,
            "unit": "allocs/op",
            "extra": "366085 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "44274230+adrienaury@users.noreply.github.com",
            "name": "Adrien Aury",
            "username": "adrienaury"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "0e2e9eaf52c06152b0f05dc8ad9154707d548b1a",
          "message": "fix(mock): global seed flag is ignored (#376)\n\n* fix(mock): global seed flag is ignored\n\n* fix: misc, readme, tests, schema\n\n* fix: missing flag buffer-size in commands\n\n* refactor: flags\n\n* refactor: flags catchErrors, config\n\n* refactor: flags caches, emptyInput\n\n* refactor: flags pprof, mask\n\n* refactor: flags repeat, repeat-until, repeat-while\n\n* refactor: flags seed, serve\n\n* refactor: flags fix writing flag\n\n* refactor: flags skips\n\n* refactor: flags stats, xmlsubscriber\n\n* fix: add missing short command descriptions\n\n* fix: flags",
          "timestamp": "2024-12-18T17:39:25+01:00",
          "tree_id": "6a31d3ee2d38bafd6cfac868a75c217adbbe0492",
          "url": "https://github.com/CGI-FR/PIMO/commit/0e2e9eaf52c06152b0f05dc8ad9154707d548b1a"
        },
        "date": 1734540670729,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkPimoRun",
            "value": 21167,
            "unit": "ns/op\t   16392 B/op\t     141 allocs/op",
            "extra": "555481 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRun - ns/op",
            "value": 21167,
            "unit": "ns/op",
            "extra": "555481 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRun - B/op",
            "value": 16392,
            "unit": "B/op",
            "extra": "555481 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRun - allocs/op",
            "value": 141,
            "unit": "allocs/op",
            "extra": "555481 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge",
            "value": 1272887,
            "unit": "ns/op\t  531984 B/op\t    1775 allocs/op",
            "extra": "8416 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge - ns/op",
            "value": 1272887,
            "unit": "ns/op",
            "extra": "8416 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge - B/op",
            "value": 531984,
            "unit": "B/op",
            "extra": "8416 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge - allocs/op",
            "value": 1775,
            "unit": "allocs/op",
            "extra": "8416 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration",
            "value": 94382375,
            "unit": "ns/op\t39536996 B/op\t  494208 allocs/op",
            "extra": "556 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration - ns/op",
            "value": 94382375,
            "unit": "ns/op",
            "extra": "556 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration - B/op",
            "value": 39536996,
            "unit": "B/op",
            "extra": "556 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration - allocs/op",
            "value": 494208,
            "unit": "allocs/op",
            "extra": "556 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume",
            "value": 34895,
            "unit": "ns/op\t   21425 B/op\t     261 allocs/op",
            "extra": "349428 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume - ns/op",
            "value": 34895,
            "unit": "ns/op",
            "extra": "349428 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume - B/op",
            "value": 21425,
            "unit": "B/op",
            "extra": "349428 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume - allocs/op",
            "value": 261,
            "unit": "allocs/op",
            "extra": "349428 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "f7b3d4b6ebc8329370ccac5768bea1aed99e6f8f",
          "message": "chore(deps): bump github.com/labstack/echo/v4 from 4.13.2 to 4.13.3 (#378)\n\nBumps [github.com/labstack/echo/v4](https://github.com/labstack/echo) from 4.13.2 to 4.13.3.\n- [Release notes](https://github.com/labstack/echo/releases)\n- [Changelog](https://github.com/labstack/echo/blob/master/CHANGELOG.md)\n- [Commits](https://github.com/labstack/echo/compare/v4.13.2...v4.13.3)\n\n---\nupdated-dependencies:\n- dependency-name: github.com/labstack/echo/v4\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2024-12-19T09:41:26+01:00",
          "tree_id": "504105e1ff699f9a890f1f4011c8b21bf4accb27",
          "url": "https://github.com/CGI-FR/PIMO/commit/f7b3d4b6ebc8329370ccac5768bea1aed99e6f8f"
        },
        "date": 1734598373051,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkPimoRun",
            "value": 21599,
            "unit": "ns/op\t   16394 B/op\t     141 allocs/op",
            "extra": "545468 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRun - ns/op",
            "value": 21599,
            "unit": "ns/op",
            "extra": "545468 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRun - B/op",
            "value": 16394,
            "unit": "B/op",
            "extra": "545468 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRun - allocs/op",
            "value": 141,
            "unit": "allocs/op",
            "extra": "545468 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge",
            "value": 1255940,
            "unit": "ns/op\t  532013 B/op\t    1775 allocs/op",
            "extra": "8450 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge - ns/op",
            "value": 1255940,
            "unit": "ns/op",
            "extra": "8450 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge - B/op",
            "value": 532013,
            "unit": "B/op",
            "extra": "8450 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge - allocs/op",
            "value": 1775,
            "unit": "allocs/op",
            "extra": "8450 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration",
            "value": 96041760,
            "unit": "ns/op\t40528665 B/op\t  506567 allocs/op",
            "extra": "571 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration - ns/op",
            "value": 96041760,
            "unit": "ns/op",
            "extra": "571 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration - B/op",
            "value": 40528665,
            "unit": "B/op",
            "extra": "571 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration - allocs/op",
            "value": 506567,
            "unit": "allocs/op",
            "extra": "571 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume",
            "value": 34088,
            "unit": "ns/op\t   21465 B/op\t     261 allocs/op",
            "extra": "354969 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume - ns/op",
            "value": 34088,
            "unit": "ns/op",
            "extra": "354969 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume - B/op",
            "value": 21465,
            "unit": "B/op",
            "extra": "354969 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume - allocs/op",
            "value": 261,
            "unit": "allocs/op",
            "extra": "354969 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "372b5f5a5f3604e7b268ab579d89820c13a0a347",
          "message": "chore(deps): bump github.com/spf13/cast from 1.7.0 to 1.7.1 (#377)\n\nBumps [github.com/spf13/cast](https://github.com/spf13/cast) from 1.7.0 to 1.7.1.\n- [Release notes](https://github.com/spf13/cast/releases)\n- [Commits](https://github.com/spf13/cast/compare/v1.7.0...v1.7.1)\n\n---\nupdated-dependencies:\n- dependency-name: github.com/spf13/cast\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2024-12-19T10:45:57+01:00",
          "tree_id": "771b1a1781f8e9d8f2665ae12990e12b79aa7771",
          "url": "https://github.com/CGI-FR/PIMO/commit/372b5f5a5f3604e7b268ab579d89820c13a0a347"
        },
        "date": 1734602231135,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkPimoRun",
            "value": 21135,
            "unit": "ns/op\t   16391 B/op\t     141 allocs/op",
            "extra": "565226 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRun - ns/op",
            "value": 21135,
            "unit": "ns/op",
            "extra": "565226 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRun - B/op",
            "value": 16391,
            "unit": "B/op",
            "extra": "565226 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRun - allocs/op",
            "value": 141,
            "unit": "allocs/op",
            "extra": "565226 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge",
            "value": 1227511,
            "unit": "ns/op\t  531984 B/op\t    1775 allocs/op",
            "extra": "8983 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge - ns/op",
            "value": 1227511,
            "unit": "ns/op",
            "extra": "8983 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge - B/op",
            "value": 531984,
            "unit": "B/op",
            "extra": "8983 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge - allocs/op",
            "value": 1775,
            "unit": "allocs/op",
            "extra": "8983 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration",
            "value": 97019229,
            "unit": "ns/op\t41370363 B/op\t  516455 allocs/op",
            "extra": "583 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration - ns/op",
            "value": 97019229,
            "unit": "ns/op",
            "extra": "583 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration - B/op",
            "value": 41370363,
            "unit": "B/op",
            "extra": "583 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration - allocs/op",
            "value": 516455,
            "unit": "allocs/op",
            "extra": "583 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume",
            "value": 33124,
            "unit": "ns/op\t   21590 B/op\t     261 allocs/op",
            "extra": "365677 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume - ns/op",
            "value": 33124,
            "unit": "ns/op",
            "extra": "365677 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume - B/op",
            "value": 21590,
            "unit": "B/op",
            "extra": "365677 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume - allocs/op",
            "value": 261,
            "unit": "allocs/op",
            "extra": "365677 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "a3e799cfc80858a488036cff29b3e66f0ce92228",
          "message": "chore(deps): bump github.com/goccy/go-yaml from 1.15.11 to 1.15.13 (#379)\n\nBumps [github.com/goccy/go-yaml](https://github.com/goccy/go-yaml) from 1.15.11 to 1.15.13.\n- [Release notes](https://github.com/goccy/go-yaml/releases)\n- [Changelog](https://github.com/goccy/go-yaml/blob/master/CHANGELOG.md)\n- [Commits](https://github.com/goccy/go-yaml/compare/v1.15.11...v1.15.13)\n\n---\nupdated-dependencies:\n- dependency-name: github.com/goccy/go-yaml\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2025-01-15T09:55:40+01:00",
          "tree_id": "657250682b84a977559f1eecb60758c0db681dbb",
          "url": "https://github.com/CGI-FR/PIMO/commit/a3e799cfc80858a488036cff29b3e66f0ce92228"
        },
        "date": 1736932035892,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkPimoRun",
            "value": 21884,
            "unit": "ns/op\t   16394 B/op\t     141 allocs/op",
            "extra": "543937 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRun - ns/op",
            "value": 21884,
            "unit": "ns/op",
            "extra": "543937 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRun - B/op",
            "value": 16394,
            "unit": "B/op",
            "extra": "543937 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRun - allocs/op",
            "value": 141,
            "unit": "allocs/op",
            "extra": "543937 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge",
            "value": 1258651,
            "unit": "ns/op\t  532080 B/op\t    1775 allocs/op",
            "extra": "8932 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge - ns/op",
            "value": 1258651,
            "unit": "ns/op",
            "extra": "8932 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge - B/op",
            "value": 532080,
            "unit": "B/op",
            "extra": "8932 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge - allocs/op",
            "value": 1775,
            "unit": "allocs/op",
            "extra": "8932 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration",
            "value": 96690288,
            "unit": "ns/op\t40528124 B/op\t  506564 allocs/op",
            "extra": "571 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration - ns/op",
            "value": 96690288,
            "unit": "ns/op",
            "extra": "571 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration - B/op",
            "value": 40528124,
            "unit": "B/op",
            "extra": "571 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration - allocs/op",
            "value": 506564,
            "unit": "allocs/op",
            "extra": "571 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume",
            "value": 34551,
            "unit": "ns/op\t   21348 B/op\t     261 allocs/op",
            "extra": "346838 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume - ns/op",
            "value": 34551,
            "unit": "ns/op",
            "extra": "346838 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume - B/op",
            "value": 21348,
            "unit": "B/op",
            "extra": "346838 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume - allocs/op",
            "value": 261,
            "unit": "allocs/op",
            "extra": "346838 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "44274230+adrienaury@users.noreply.github.com",
            "name": "Adrien Aury",
            "username": "adrienaury"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "f2acba3afe9402ee22c40aa68f6d150ee7f9f172",
          "message": "feat: partition mask (#383)\n\n* feat(partition): add venom test\n\n* feat(partition): create empty partition mask\n\n* feat(partition): test partition conditions\n\n* feat(partition): exec active partition\n\n* fix(partition): partitions must be ordered\n\n* feat(partition): update docs",
          "timestamp": "2025-01-15T14:34:54+01:00",
          "tree_id": "3f6ea05c2064566cbe82f7652300b89510e21e17",
          "url": "https://github.com/CGI-FR/PIMO/commit/f2acba3afe9402ee22c40aa68f6d150ee7f9f172"
        },
        "date": 1736948788910,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkPimoRun",
            "value": 21323,
            "unit": "ns/op\t   16410 B/op\t     141 allocs/op",
            "extra": "568656 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRun - ns/op",
            "value": 21323,
            "unit": "ns/op",
            "extra": "568656 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRun - B/op",
            "value": 16410,
            "unit": "B/op",
            "extra": "568656 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRun - allocs/op",
            "value": 141,
            "unit": "allocs/op",
            "extra": "568656 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge",
            "value": 1240087,
            "unit": "ns/op\t  531987 B/op\t    1775 allocs/op",
            "extra": "8986 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge - ns/op",
            "value": 1240087,
            "unit": "ns/op",
            "extra": "8986 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge - B/op",
            "value": 531987,
            "unit": "B/op",
            "extra": "8986 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge - allocs/op",
            "value": 1775,
            "unit": "allocs/op",
            "extra": "8986 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration",
            "value": 98737907,
            "unit": "ns/op\t41577173 B/op\t  518917 allocs/op",
            "extra": "586 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration - ns/op",
            "value": 98737907,
            "unit": "ns/op",
            "extra": "586 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration - B/op",
            "value": 41577173,
            "unit": "B/op",
            "extra": "586 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration - allocs/op",
            "value": 518917,
            "unit": "allocs/op",
            "extra": "586 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume",
            "value": 34465,
            "unit": "ns/op\t   21393 B/op\t     261 allocs/op",
            "extra": "352971 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume - ns/op",
            "value": 34465,
            "unit": "ns/op",
            "extra": "352971 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume - B/op",
            "value": 21393,
            "unit": "B/op",
            "extra": "352971 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume - allocs/op",
            "value": 261,
            "unit": "allocs/op",
            "extra": "352971 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "44274230+adrienaury@users.noreply.github.com",
            "name": "Adrien Aury",
            "username": "adrienaury"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "1873072e3a02528f31652af0c62eecc682e45de5",
          "message": "feat: add mask segments (#385)\n\n* feat(segment): create empty mask\n\n* feat(segment): implement mask\n\n* docs(segment): changelog and readme",
          "timestamp": "2025-01-15T16:19:35+01:00",
          "tree_id": "29503e78ff34e06ffa2d783ef092649abe9c959f",
          "url": "https://github.com/CGI-FR/PIMO/commit/1873072e3a02528f31652af0c62eecc682e45de5"
        },
        "date": 1736955069574,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkPimoRun",
            "value": 21440,
            "unit": "ns/op\t   16392 B/op\t     141 allocs/op",
            "extra": "553785 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRun - ns/op",
            "value": 21440,
            "unit": "ns/op",
            "extra": "553785 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRun - B/op",
            "value": 16392,
            "unit": "B/op",
            "extra": "553785 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRun - allocs/op",
            "value": 141,
            "unit": "allocs/op",
            "extra": "553785 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge",
            "value": 1227006,
            "unit": "ns/op\t  532102 B/op\t    1775 allocs/op",
            "extra": "8923 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge - ns/op",
            "value": 1227006,
            "unit": "ns/op",
            "extra": "8923 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge - B/op",
            "value": 532102,
            "unit": "B/op",
            "extra": "8923 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge - allocs/op",
            "value": 1775,
            "unit": "allocs/op",
            "extra": "8923 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration",
            "value": 98348904,
            "unit": "ns/op\t41716058 B/op\t  520567 allocs/op",
            "extra": "588 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration - ns/op",
            "value": 98348904,
            "unit": "ns/op",
            "extra": "588 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration - B/op",
            "value": 41716058,
            "unit": "B/op",
            "extra": "588 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration - allocs/op",
            "value": 520567,
            "unit": "allocs/op",
            "extra": "588 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume",
            "value": 34073,
            "unit": "ns/op\t   21527 B/op\t     261 allocs/op",
            "extra": "372757 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume - ns/op",
            "value": 34073,
            "unit": "ns/op",
            "extra": "372757 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume - B/op",
            "value": 21527,
            "unit": "B/op",
            "extra": "372757 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume - allocs/op",
            "value": 261,
            "unit": "allocs/op",
            "extra": "372757 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "44274230+adrienaury@users.noreply.github.com",
            "name": "Adrien Aury",
            "username": "adrienaury"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "e41bd20617ea428e285c51422f5ad4b3b358065d",
          "message": "docs(partitions): fix example in readme",
          "timestamp": "2025-01-16T09:48:11+01:00",
          "tree_id": "a40ddececc4d2a00e1d6a099086b6cd4225c17b1",
          "url": "https://github.com/CGI-FR/PIMO/commit/e41bd20617ea428e285c51422f5ad4b3b358065d"
        },
        "date": 1737017969552,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkPimoRun",
            "value": 21445,
            "unit": "ns/op\t   16392 B/op\t     141 allocs/op",
            "extra": "553933 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRun - ns/op",
            "value": 21445,
            "unit": "ns/op",
            "extra": "553933 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRun - B/op",
            "value": 16392,
            "unit": "B/op",
            "extra": "553933 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRun - allocs/op",
            "value": 141,
            "unit": "allocs/op",
            "extra": "553933 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge",
            "value": 1230881,
            "unit": "ns/op\t  532002 B/op\t    1775 allocs/op",
            "extra": "9076 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge - ns/op",
            "value": 1230881,
            "unit": "ns/op",
            "extra": "9076 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge - B/op",
            "value": 532002,
            "unit": "B/op",
            "extra": "9076 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge - allocs/op",
            "value": 1775,
            "unit": "allocs/op",
            "extra": "9076 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration",
            "value": 97238306,
            "unit": "ns/op\t41160966 B/op\t  513980 allocs/op",
            "extra": "580 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration - ns/op",
            "value": 97238306,
            "unit": "ns/op",
            "extra": "580 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration - B/op",
            "value": 41160966,
            "unit": "B/op",
            "extra": "580 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration - allocs/op",
            "value": 513980,
            "unit": "allocs/op",
            "extra": "580 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume",
            "value": 34866,
            "unit": "ns/op\t   21446 B/op\t     261 allocs/op",
            "extra": "357122 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume - ns/op",
            "value": 34866,
            "unit": "ns/op",
            "extra": "357122 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume - B/op",
            "value": 21446,
            "unit": "B/op",
            "extra": "357122 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume - allocs/op",
            "value": 261,
            "unit": "allocs/op",
            "extra": "357122 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "b4efcc14a932a86f0f19ad623a9aef40939cead1",
          "message": "chore(deps): bump github.com/invopop/jsonschema from 0.12.0 to 0.13.0 (#380)\n\nBumps [github.com/invopop/jsonschema](https://github.com/invopop/jsonschema) from 0.12.0 to 0.13.0.\n- [Commits](https://github.com/invopop/jsonschema/compare/v0.12.0...v0.13.0)\n\n---\nupdated-dependencies:\n- dependency-name: github.com/invopop/jsonschema\n  dependency-type: direct:production\n  update-type: version-update:semver-minor\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2025-01-16T15:38:44+01:00",
          "tree_id": "577f0434a50abeeb3b82522b20851ebac76fb1e3",
          "url": "https://github.com/CGI-FR/PIMO/commit/b4efcc14a932a86f0f19ad623a9aef40939cead1"
        },
        "date": 1737039003327,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkPimoRun",
            "value": 21347,
            "unit": "ns/op\t   16393 B/op\t     141 allocs/op",
            "extra": "552318 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRun - ns/op",
            "value": 21347,
            "unit": "ns/op",
            "extra": "552318 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRun - B/op",
            "value": 16393,
            "unit": "B/op",
            "extra": "552318 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRun - allocs/op",
            "value": 141,
            "unit": "allocs/op",
            "extra": "552318 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge",
            "value": 1232359,
            "unit": "ns/op\t  532005 B/op\t    1775 allocs/op",
            "extra": "9064 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge - ns/op",
            "value": 1232359,
            "unit": "ns/op",
            "extra": "9064 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge - B/op",
            "value": 532005,
            "unit": "B/op",
            "extra": "9064 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge - allocs/op",
            "value": 1775,
            "unit": "allocs/op",
            "extra": "9064 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration",
            "value": 99646714,
            "unit": "ns/op\t42407747 B/op\t  528803 allocs/op",
            "extra": "598 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration - ns/op",
            "value": 99646714,
            "unit": "ns/op",
            "extra": "598 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration - B/op",
            "value": 42407747,
            "unit": "B/op",
            "extra": "598 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration - allocs/op",
            "value": 528803,
            "unit": "allocs/op",
            "extra": "598 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume",
            "value": 35022,
            "unit": "ns/op\t   21520 B/op\t     261 allocs/op",
            "extra": "373636 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume - ns/op",
            "value": 35022,
            "unit": "ns/op",
            "extra": "373636 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume - B/op",
            "value": 21520,
            "unit": "B/op",
            "extra": "373636 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume - allocs/op",
            "value": 261,
            "unit": "allocs/op",
            "extra": "373636 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "0bdb00faf7c236b5e5865c0cad42be41814cdaf6",
          "message": "chore(deps): bump golang.org/x/crypto from 0.31.0 to 0.32.0 (#381)\n\nBumps [golang.org/x/crypto](https://github.com/golang/crypto) from 0.31.0 to 0.32.0.\n- [Commits](https://github.com/golang/crypto/compare/v0.31.0...v0.32.0)\n\n---\nupdated-dependencies:\n- dependency-name: golang.org/x/crypto\n  dependency-type: direct:production\n  update-type: version-update:semver-minor\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2025-01-16T16:29:54+01:00",
          "tree_id": "b081f7e3c4456319c9f457ce58dc1c46dee2c220",
          "url": "https://github.com/CGI-FR/PIMO/commit/0bdb00faf7c236b5e5865c0cad42be41814cdaf6"
        },
        "date": 1737042082335,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkPimoRun",
            "value": 21478,
            "unit": "ns/op\t   16393 B/op\t     141 allocs/op",
            "extra": "548671 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRun - ns/op",
            "value": 21478,
            "unit": "ns/op",
            "extra": "548671 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRun - B/op",
            "value": 16393,
            "unit": "B/op",
            "extra": "548671 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRun - allocs/op",
            "value": 141,
            "unit": "allocs/op",
            "extra": "548671 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge",
            "value": 1247459,
            "unit": "ns/op\t  532046 B/op\t    1775 allocs/op",
            "extra": "8398 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge - ns/op",
            "value": 1247459,
            "unit": "ns/op",
            "extra": "8398 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge - B/op",
            "value": 532046,
            "unit": "B/op",
            "extra": "8398 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge - allocs/op",
            "value": 1775,
            "unit": "allocs/op",
            "extra": "8398 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration",
            "value": 96174435,
            "unit": "ns/op\t40459815 B/op\t  505743 allocs/op",
            "extra": "570 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration - ns/op",
            "value": 96174435,
            "unit": "ns/op",
            "extra": "570 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration - B/op",
            "value": 40459815,
            "unit": "B/op",
            "extra": "570 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration - allocs/op",
            "value": 505743,
            "unit": "allocs/op",
            "extra": "570 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume",
            "value": 34942,
            "unit": "ns/op\t   21566 B/op\t     261 allocs/op",
            "extra": "368284 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume - ns/op",
            "value": 34942,
            "unit": "ns/op",
            "extra": "368284 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume - B/op",
            "value": 21566,
            "unit": "B/op",
            "extra": "368284 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume - allocs/op",
            "value": 261,
            "unit": "allocs/op",
            "extra": "368284 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "8dde85bcf708c94c7d8a0634f209af8c30acca7c",
          "message": "chore(deps): bump github.com/goccy/go-yaml from 1.15.13 to 1.15.15 (#387)\n\nBumps [github.com/goccy/go-yaml](https://github.com/goccy/go-yaml) from 1.15.13 to 1.15.15.\n- [Release notes](https://github.com/goccy/go-yaml/releases)\n- [Changelog](https://github.com/goccy/go-yaml/blob/master/CHANGELOG.md)\n- [Commits](https://github.com/goccy/go-yaml/compare/v1.15.13...v1.15.15)\n\n---\nupdated-dependencies:\n- dependency-name: github.com/goccy/go-yaml\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2025-01-20T09:58:59+01:00",
          "tree_id": "3286aa44acce344048d9c0d7ab4b6230939ae69d",
          "url": "https://github.com/CGI-FR/PIMO/commit/8dde85bcf708c94c7d8a0634f209af8c30acca7c"
        },
        "date": 1737364222025,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkPimoRun",
            "value": 21736,
            "unit": "ns/op\t   16394 B/op\t     141 allocs/op",
            "extra": "545094 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRun - ns/op",
            "value": 21736,
            "unit": "ns/op",
            "extra": "545094 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRun - B/op",
            "value": 16394,
            "unit": "B/op",
            "extra": "545094 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRun - allocs/op",
            "value": 141,
            "unit": "allocs/op",
            "extra": "545094 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge",
            "value": 1244332,
            "unit": "ns/op\t  532047 B/op\t    1775 allocs/op",
            "extra": "8758 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge - ns/op",
            "value": 1244332,
            "unit": "ns/op",
            "extra": "8758 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge - B/op",
            "value": 532047,
            "unit": "B/op",
            "extra": "8758 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge - allocs/op",
            "value": 1775,
            "unit": "allocs/op",
            "extra": "8758 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration",
            "value": 97397982,
            "unit": "ns/op\t40599888 B/op\t  507388 allocs/op",
            "extra": "572 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration - ns/op",
            "value": 97397982,
            "unit": "ns/op",
            "extra": "572 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration - B/op",
            "value": 40599888,
            "unit": "B/op",
            "extra": "572 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration - allocs/op",
            "value": 507388,
            "unit": "allocs/op",
            "extra": "572 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume",
            "value": 34608,
            "unit": "ns/op\t   21442 B/op\t     261 allocs/op",
            "extra": "357675 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume - ns/op",
            "value": 34608,
            "unit": "ns/op",
            "extra": "357675 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume - B/op",
            "value": 21442,
            "unit": "B/op",
            "extra": "357675 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume - allocs/op",
            "value": 261,
            "unit": "allocs/op",
            "extra": "357675 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "44274230+adrienaury@users.noreply.github.com",
            "name": "Adrien Aury",
            "username": "adrienaury"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "ac27e6023bd41355a0524934f513ab4289555795",
          "message": "feat: improve segments mask (#390)\n\n* feat: improve segments mask\n\n* feat: log mask",
          "timestamp": "2025-01-20T15:58:40+01:00",
          "tree_id": "4f8f9e533a6202b96d211449c0a4a5b91db4d9a7",
          "url": "https://github.com/CGI-FR/PIMO/commit/ac27e6023bd41355a0524934f513ab4289555795"
        },
        "date": 1737385800883,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkPimoRun",
            "value": 21437,
            "unit": "ns/op\t   16392 B/op\t     141 allocs/op",
            "extra": "556972 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRun - ns/op",
            "value": 21437,
            "unit": "ns/op",
            "extra": "556972 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRun - B/op",
            "value": 16392,
            "unit": "B/op",
            "extra": "556972 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRun - allocs/op",
            "value": 141,
            "unit": "allocs/op",
            "extra": "556972 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge",
            "value": 1245667,
            "unit": "ns/op\t  531990 B/op\t    1775 allocs/op",
            "extra": "8824 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge - ns/op",
            "value": 1245667,
            "unit": "ns/op",
            "extra": "8824 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge - B/op",
            "value": 531990,
            "unit": "B/op",
            "extra": "8824 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge - allocs/op",
            "value": 1775,
            "unit": "allocs/op",
            "extra": "8824 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration",
            "value": 96251999,
            "unit": "ns/op\t40460393 B/op\t  505746 allocs/op",
            "extra": "570 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration - ns/op",
            "value": 96251999,
            "unit": "ns/op",
            "extra": "570 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration - B/op",
            "value": 40460393,
            "unit": "B/op",
            "extra": "570 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration - allocs/op",
            "value": 505746,
            "unit": "allocs/op",
            "extra": "570 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume",
            "value": 33643,
            "unit": "ns/op\t   21354 B/op\t     261 allocs/op",
            "extra": "346180 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume - ns/op",
            "value": 33643,
            "unit": "ns/op",
            "extra": "346180 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume - B/op",
            "value": 21354,
            "unit": "B/op",
            "extra": "346180 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume - allocs/op",
            "value": 261,
            "unit": "allocs/op",
            "extra": "346180 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "44274230+adrienaury@users.noreply.github.com",
            "name": "Adrien Aury",
            "username": "adrienaury"
          },
          "committer": {
            "email": "44274230+adrienaury@users.noreply.github.com",
            "name": "Adrien Aury",
            "username": "adrienaury"
          },
          "distinct": true,
          "id": "8a3cf21e19e17eb69caa6263437aa78431ed93fa",
          "message": "fix(semgent): add missing omitempty",
          "timestamp": "2025-01-22T13:31:05Z",
          "tree_id": "d971bdc0c1a125492f4ad2019568d5ca0bbacbd7",
          "url": "https://github.com/CGI-FR/PIMO/commit/8a3cf21e19e17eb69caa6263437aa78431ed93fa"
        },
        "date": 1737553355267,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkPimoRun",
            "value": 21810,
            "unit": "ns/op\t   16393 B/op\t     141 allocs/op",
            "extra": "552856 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRun - ns/op",
            "value": 21810,
            "unit": "ns/op",
            "extra": "552856 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRun - B/op",
            "value": 16393,
            "unit": "B/op",
            "extra": "552856 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRun - allocs/op",
            "value": 141,
            "unit": "allocs/op",
            "extra": "552856 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge",
            "value": 1231614,
            "unit": "ns/op\t  532027 B/op\t    1775 allocs/op",
            "extra": "9106 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge - ns/op",
            "value": 1231614,
            "unit": "ns/op",
            "extra": "9106 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge - B/op",
            "value": 532027,
            "unit": "B/op",
            "extra": "9106 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge - allocs/op",
            "value": 1775,
            "unit": "allocs/op",
            "extra": "9106 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration",
            "value": 98651561,
            "unit": "ns/op\t41854454 B/op\t  522212 allocs/op",
            "extra": "590 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration - ns/op",
            "value": 98651561,
            "unit": "ns/op",
            "extra": "590 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration - B/op",
            "value": 41854454,
            "unit": "B/op",
            "extra": "590 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration - allocs/op",
            "value": 522212,
            "unit": "allocs/op",
            "extra": "590 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume",
            "value": 34339,
            "unit": "ns/op\t   21382 B/op\t     261 allocs/op",
            "extra": "354238 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume - ns/op",
            "value": 34339,
            "unit": "ns/op",
            "extra": "354238 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume - B/op",
            "value": 21382,
            "unit": "B/op",
            "extra": "354238 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume - allocs/op",
            "value": 261,
            "unit": "allocs/op",
            "extra": "354238 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "0a1fe35b34b07a4b225e9defa5a56dda5c24b2f9",
          "message": "chore(deps): bump github.com/goccy/go-json from 0.10.4 to 0.10.5 (#391)\n\nBumps [github.com/goccy/go-json](https://github.com/goccy/go-json) from 0.10.4 to 0.10.5.\n- [Release notes](https://github.com/goccy/go-json/releases)\n- [Changelog](https://github.com/goccy/go-json/blob/master/CHANGELOG.md)\n- [Commits](https://github.com/goccy/go-json/compare/v0.10.4...v0.10.5)\n\n---\nupdated-dependencies:\n- dependency-name: github.com/goccy/go-json\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2025-02-05T09:47:06+01:00",
          "tree_id": "051bdcfe330063b46f4c4baf7f8f6433adff3da9",
          "url": "https://github.com/CGI-FR/PIMO/commit/0a1fe35b34b07a4b225e9defa5a56dda5c24b2f9"
        },
        "date": 1738745910713,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkPimoRun",
            "value": 21791,
            "unit": "ns/op\t   16393 B/op\t     141 allocs/op",
            "extra": "549921 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRun - ns/op",
            "value": 21791,
            "unit": "ns/op",
            "extra": "549921 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRun - B/op",
            "value": 16393,
            "unit": "B/op",
            "extra": "549921 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRun - allocs/op",
            "value": 141,
            "unit": "allocs/op",
            "extra": "549921 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge",
            "value": 1256821,
            "unit": "ns/op\t  532023 B/op\t    1775 allocs/op",
            "extra": "8564 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge - ns/op",
            "value": 1256821,
            "unit": "ns/op",
            "extra": "8564 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge - B/op",
            "value": 532023,
            "unit": "B/op",
            "extra": "8564 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge - allocs/op",
            "value": 1775,
            "unit": "allocs/op",
            "extra": "8564 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration",
            "value": 95635896,
            "unit": "ns/op\t39666862 B/op\t  495855 allocs/op",
            "extra": "558 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration - ns/op",
            "value": 95635896,
            "unit": "ns/op",
            "extra": "558 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration - B/op",
            "value": 39666862,
            "unit": "B/op",
            "extra": "558 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration - allocs/op",
            "value": 495855,
            "unit": "allocs/op",
            "extra": "558 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume",
            "value": 34185,
            "unit": "ns/op\t   21381 B/op\t     261 allocs/op",
            "extra": "354180 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume - ns/op",
            "value": 34185,
            "unit": "ns/op",
            "extra": "354180 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume - B/op",
            "value": 21381,
            "unit": "B/op",
            "extra": "354180 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume - allocs/op",
            "value": 261,
            "unit": "allocs/op",
            "extra": "354180 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "youen.peron@gmail.com",
            "name": "Youen Péron",
            "username": "youen"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "dea579a8eee38155c045d17c635ea5dd8268b7d2",
          "message": "fix(command): parse command ligne with shellwords (#396)",
          "timestamp": "2025-02-07T14:06:23+01:00",
          "tree_id": "a0515b11d0e069c61f2467ca487ce173d640fde3",
          "url": "https://github.com/CGI-FR/PIMO/commit/dea579a8eee38155c045d17c635ea5dd8268b7d2"
        },
        "date": 1738934306347,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkPimoRun",
            "value": 23612,
            "unit": "ns/op\t   16399 B/op\t     141 allocs/op",
            "extra": "511072 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRun - ns/op",
            "value": 23612,
            "unit": "ns/op",
            "extra": "511072 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRun - B/op",
            "value": 16399,
            "unit": "B/op",
            "extra": "511072 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRun - allocs/op",
            "value": 141,
            "unit": "allocs/op",
            "extra": "511072 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge",
            "value": 1359444,
            "unit": "ns/op\t  532237 B/op\t    1788 allocs/op",
            "extra": "7695 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge - ns/op",
            "value": 1359444,
            "unit": "ns/op",
            "extra": "7695 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge - B/op",
            "value": 532237,
            "unit": "B/op",
            "extra": "7695 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge - allocs/op",
            "value": 1788,
            "unit": "allocs/op",
            "extra": "7695 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration",
            "value": 96643383,
            "unit": "ns/op\t37696066 B/op\t  471143 allocs/op",
            "extra": "528 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration - ns/op",
            "value": 96643383,
            "unit": "ns/op",
            "extra": "528 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration - B/op",
            "value": 37696066,
            "unit": "B/op",
            "extra": "528 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration - allocs/op",
            "value": 471143,
            "unit": "allocs/op",
            "extra": "528 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume",
            "value": 35504,
            "unit": "ns/op\t   21379 B/op\t     261 allocs/op",
            "extra": "343390 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume - ns/op",
            "value": 35504,
            "unit": "ns/op",
            "extra": "343390 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume - B/op",
            "value": 21379,
            "unit": "B/op",
            "extra": "343390 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume - allocs/op",
            "value": 261,
            "unit": "allocs/op",
            "extra": "343390 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "c6493a85fc195d21ee7421f84855ffcfd9c52184",
          "message": "chore(deps): bump github.com/goccy/go-yaml from 1.15.15 to 1.15.23 (#402)\n\nBumps [github.com/goccy/go-yaml](https://github.com/goccy/go-yaml) from 1.15.15 to 1.15.23.\n- [Release notes](https://github.com/goccy/go-yaml/releases)\n- [Changelog](https://github.com/goccy/go-yaml/blob/master/CHANGELOG.md)\n- [Commits](https://github.com/goccy/go-yaml/compare/v1.15.15...v1.15.23)\n\n---\nupdated-dependencies:\n- dependency-name: github.com/goccy/go-yaml\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2025-02-26T11:31:11+01:00",
          "tree_id": "a354cced93908bf9680280796a62e43ade5d2628",
          "url": "https://github.com/CGI-FR/PIMO/commit/c6493a85fc195d21ee7421f84855ffcfd9c52184"
        },
        "date": 1740566560118,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkPimoRun",
            "value": 21601,
            "unit": "ns/op\t   16392 B/op\t     141 allocs/op",
            "extra": "558586 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRun - ns/op",
            "value": 21601,
            "unit": "ns/op",
            "extra": "558586 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRun - B/op",
            "value": 16392,
            "unit": "B/op",
            "extra": "558586 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRun - allocs/op",
            "value": 141,
            "unit": "allocs/op",
            "extra": "558586 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge",
            "value": 1255257,
            "unit": "ns/op\t  532085 B/op\t    1788 allocs/op",
            "extra": "8677 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge - ns/op",
            "value": 1255257,
            "unit": "ns/op",
            "extra": "8677 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge - B/op",
            "value": 532085,
            "unit": "B/op",
            "extra": "8677 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge - allocs/op",
            "value": 1788,
            "unit": "allocs/op",
            "extra": "8677 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration",
            "value": 97678075,
            "unit": "ns/op\t41438310 B/op\t  517271 allocs/op",
            "extra": "584 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration - ns/op",
            "value": 97678075,
            "unit": "ns/op",
            "extra": "584 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration - B/op",
            "value": 41438310,
            "unit": "B/op",
            "extra": "584 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration - allocs/op",
            "value": 517271,
            "unit": "allocs/op",
            "extra": "584 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume",
            "value": 34096,
            "unit": "ns/op\t   21497 B/op\t     261 allocs/op",
            "extra": "376296 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume - ns/op",
            "value": 34096,
            "unit": "ns/op",
            "extra": "376296 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume - B/op",
            "value": 21497,
            "unit": "B/op",
            "extra": "376296 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume - allocs/op",
            "value": 261,
            "unit": "allocs/op",
            "extra": "376296 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "814592d15f6db1fb5706d7fbc960ed213cb35ae7",
          "message": "chore(deps): bump golang.org/x/text from 0.21.0 to 0.22.0 (#394)\n\nBumps [golang.org/x/text](https://github.com/golang/text) from 0.21.0 to 0.22.0.\n- [Release notes](https://github.com/golang/text/releases)\n- [Commits](https://github.com/golang/text/compare/v0.21.0...v0.22.0)\n\n---\nupdated-dependencies:\n- dependency-name: golang.org/x/text\n  dependency-type: direct:production\n  update-type: version-update:semver-minor\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2025-02-26T11:45:09+01:00",
          "tree_id": "2d87b218f50dbc28872e083b2ad0621d7235dc6d",
          "url": "https://github.com/CGI-FR/PIMO/commit/814592d15f6db1fb5706d7fbc960ed213cb35ae7"
        },
        "date": 1740567396677,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkPimoRun",
            "value": 21379,
            "unit": "ns/op\t   16391 B/op\t     141 allocs/op",
            "extra": "566136 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRun - ns/op",
            "value": 21379,
            "unit": "ns/op",
            "extra": "566136 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRun - B/op",
            "value": 16391,
            "unit": "B/op",
            "extra": "566136 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRun - allocs/op",
            "value": 141,
            "unit": "allocs/op",
            "extra": "566136 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge",
            "value": 1221850,
            "unit": "ns/op\t  532089 B/op\t    1788 allocs/op",
            "extra": "9032 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge - ns/op",
            "value": 1221850,
            "unit": "ns/op",
            "extra": "9032 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge - B/op",
            "value": 532089,
            "unit": "B/op",
            "extra": "9032 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge - allocs/op",
            "value": 1788,
            "unit": "allocs/op",
            "extra": "9032 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration",
            "value": 97746758,
            "unit": "ns/op\t41785775 B/op\t  521393 allocs/op",
            "extra": "589 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration - ns/op",
            "value": 97746758,
            "unit": "ns/op",
            "extra": "589 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration - B/op",
            "value": 41785775,
            "unit": "B/op",
            "extra": "589 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration - allocs/op",
            "value": 521393,
            "unit": "allocs/op",
            "extra": "589 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume",
            "value": 34401,
            "unit": "ns/op\t   21605 B/op\t     261 allocs/op",
            "extra": "364110 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume - ns/op",
            "value": 34401,
            "unit": "ns/op",
            "extra": "364110 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume - B/op",
            "value": 21605,
            "unit": "B/op",
            "extra": "364110 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume - allocs/op",
            "value": 261,
            "unit": "allocs/op",
            "extra": "364110 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "e4a5271d6952a500f5aeda04642cdf7a0c15688e",
          "message": "chore(deps): bump github.com/spf13/cobra from 1.8.1 to 1.9.1 (#401)\n\nBumps [github.com/spf13/cobra](https://github.com/spf13/cobra) from 1.8.1 to 1.9.1.\n- [Release notes](https://github.com/spf13/cobra/releases)\n- [Commits](https://github.com/spf13/cobra/compare/v1.8.1...v1.9.1)\n\n---\nupdated-dependencies:\n- dependency-name: github.com/spf13/cobra\n  dependency-type: direct:production\n  update-type: version-update:semver-minor\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2025-02-26T11:57:53+01:00",
          "tree_id": "8342e3fb179237e825207fdeff648bbab102a83f",
          "url": "https://github.com/CGI-FR/PIMO/commit/e4a5271d6952a500f5aeda04642cdf7a0c15688e"
        },
        "date": 1740568153577,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkPimoRun",
            "value": 21591,
            "unit": "ns/op\t   16393 B/op\t     141 allocs/op",
            "extra": "553158 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRun - ns/op",
            "value": 21591,
            "unit": "ns/op",
            "extra": "553158 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRun - B/op",
            "value": 16393,
            "unit": "B/op",
            "extra": "553158 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRun - allocs/op",
            "value": 141,
            "unit": "allocs/op",
            "extra": "553158 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge",
            "value": 1231969,
            "unit": "ns/op\t  532177 B/op\t    1789 allocs/op",
            "extra": "8946 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge - ns/op",
            "value": 1231969,
            "unit": "ns/op",
            "extra": "8946 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge - B/op",
            "value": 532177,
            "unit": "B/op",
            "extra": "8946 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge - allocs/op",
            "value": 1789,
            "unit": "allocs/op",
            "extra": "8946 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration",
            "value": 98015451,
            "unit": "ns/op\t41715060 B/op\t  520564 allocs/op",
            "extra": "588 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration - ns/op",
            "value": 98015451,
            "unit": "ns/op",
            "extra": "588 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration - B/op",
            "value": 41715060,
            "unit": "B/op",
            "extra": "588 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration - allocs/op",
            "value": 520564,
            "unit": "allocs/op",
            "extra": "588 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume",
            "value": 33809,
            "unit": "ns/op\t   21496 B/op\t     261 allocs/op",
            "extra": "376497 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume - ns/op",
            "value": 33809,
            "unit": "ns/op",
            "extra": "376497 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume - B/op",
            "value": 21496,
            "unit": "B/op",
            "extra": "376497 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume - allocs/op",
            "value": 261,
            "unit": "allocs/op",
            "extra": "376497 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "44274230+adrienaury@users.noreply.github.com",
            "name": "Adrien Aury",
            "username": "adrienaury"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "01ea0aa7f83ff04fb7f82e62663374c7072244a8",
          "message": "fix(findincsv): memory optimization (#405)\n\n* fix(findincsv): externalize csv as dict caching in uri pkg\n\n* fix(findincsv): cache csv by key\n\n* fix(findincsv): entries by key memory optim",
          "timestamp": "2025-03-03T09:56:55+01:00",
          "tree_id": "83824e77e55e79ccfdaaad2782cf2356ecb2902f",
          "url": "https://github.com/CGI-FR/PIMO/commit/01ea0aa7f83ff04fb7f82e62663374c7072244a8"
        },
        "date": 1740992849139,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkPimoRun",
            "value": 21523,
            "unit": "ns/op\t   16392 B/op\t     141 allocs/op",
            "extra": "558080 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRun - ns/op",
            "value": 21523,
            "unit": "ns/op",
            "extra": "558080 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRun - B/op",
            "value": 16392,
            "unit": "B/op",
            "extra": "558080 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRun - allocs/op",
            "value": 141,
            "unit": "allocs/op",
            "extra": "558080 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge",
            "value": 1243629,
            "unit": "ns/op\t  532146 B/op\t    1788 allocs/op",
            "extra": "8904 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge - ns/op",
            "value": 1243629,
            "unit": "ns/op",
            "extra": "8904 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge - B/op",
            "value": 532146,
            "unit": "B/op",
            "extra": "8904 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge - allocs/op",
            "value": 1788,
            "unit": "allocs/op",
            "extra": "8904 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration",
            "value": 2034820,
            "unit": "ns/op\t 1523103 B/op\t   19185 allocs/op",
            "extra": "5196 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration - ns/op",
            "value": 2034820,
            "unit": "ns/op",
            "extra": "5196 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration - B/op",
            "value": 1523103,
            "unit": "B/op",
            "extra": "5196 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration - allocs/op",
            "value": 19185,
            "unit": "allocs/op",
            "extra": "5196 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume",
            "value": 33749,
            "unit": "ns/op\t   21060 B/op\t     261 allocs/op",
            "extra": "384231 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume - ns/op",
            "value": 33749,
            "unit": "ns/op",
            "extra": "384231 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume - B/op",
            "value": 21060,
            "unit": "B/op",
            "extra": "384231 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume - allocs/op",
            "value": 261,
            "unit": "allocs/op",
            "extra": "384231 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "44274230+adrienaury@users.noreply.github.com",
            "name": "Adrien Aury",
            "username": "adrienaury"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "85e7df5fd852669039624ca549b7251b426660b7",
          "message": "chore: go 1.24 (#411)\n\n* chore: go 1.24\n\n* test: fix venom test no route config\n\n* test: fix venom test no route config\n\n* test: fix venom test curl version",
          "timestamp": "2025-03-24T12:29:59+01:00",
          "tree_id": "85e8fa2adf1ca4fb73cc26b74299f538e861d5a2",
          "url": "https://github.com/CGI-FR/PIMO/commit/85e7df5fd852669039624ca549b7251b426660b7"
        },
        "date": 1742816424914,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkPimoRun",
            "value": 21494,
            "unit": "ns/op\t   16633 B/op\t     144 allocs/op",
            "extra": "550614 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRun - ns/op",
            "value": 21494,
            "unit": "ns/op",
            "extra": "550614 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRun - B/op",
            "value": 16633,
            "unit": "B/op",
            "extra": "550614 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRun - allocs/op",
            "value": 144,
            "unit": "allocs/op",
            "extra": "550614 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge",
            "value": 1212332,
            "unit": "ns/op\t  520855 B/op\t    1933 allocs/op",
            "extra": "9160 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge - ns/op",
            "value": 1212332,
            "unit": "ns/op",
            "extra": "9160 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge - B/op",
            "value": 520855,
            "unit": "B/op",
            "extra": "9160 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge - allocs/op",
            "value": 1933,
            "unit": "allocs/op",
            "extra": "9160 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration",
            "value": 1900728,
            "unit": "ns/op\t 1501597 B/op\t   20835 allocs/op",
            "extra": "5487 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration - ns/op",
            "value": 1900728,
            "unit": "ns/op",
            "extra": "5487 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration - B/op",
            "value": 1501597,
            "unit": "B/op",
            "extra": "5487 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration - allocs/op",
            "value": 20835,
            "unit": "allocs/op",
            "extra": "5487 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume",
            "value": 32406,
            "unit": "ns/op\t   23805 B/op\t     280 allocs/op",
            "extra": "394280 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume - ns/op",
            "value": 32406,
            "unit": "ns/op",
            "extra": "394280 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume - B/op",
            "value": 23805,
            "unit": "B/op",
            "extra": "394280 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume - allocs/op",
            "value": 280,
            "unit": "allocs/op",
            "extra": "394280 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "9465571b0e53ccfe73bf95a527557a5c9346e6c3",
          "message": "chore(deps): bump golang.org/x/crypto from 0.32.0 to 0.36.0 (#406)\n\nBumps [golang.org/x/crypto](https://github.com/golang/crypto) from 0.32.0 to 0.36.0.\n- [Commits](https://github.com/golang/crypto/compare/v0.32.0...v0.36.0)\n\n---\nupdated-dependencies:\n- dependency-name: golang.org/x/crypto\n  dependency-type: direct:production\n  update-type: version-update:semver-minor\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2025-03-24T13:50:15+01:00",
          "tree_id": "05501b9e20071330125886b88295fc5b9ad9aeac",
          "url": "https://github.com/CGI-FR/PIMO/commit/9465571b0e53ccfe73bf95a527557a5c9346e6c3"
        },
        "date": 1742821246762,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkPimoRun",
            "value": 21732,
            "unit": "ns/op\t   16633 B/op\t     144 allocs/op",
            "extra": "550430 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRun - ns/op",
            "value": 21732,
            "unit": "ns/op",
            "extra": "550430 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRun - B/op",
            "value": 16633,
            "unit": "B/op",
            "extra": "550430 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRun - allocs/op",
            "value": 144,
            "unit": "allocs/op",
            "extra": "550430 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge",
            "value": 1210827,
            "unit": "ns/op\t  520819 B/op\t    1933 allocs/op",
            "extra": "9242 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge - ns/op",
            "value": 1210827,
            "unit": "ns/op",
            "extra": "9242 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge - B/op",
            "value": 520819,
            "unit": "B/op",
            "extra": "9242 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge - allocs/op",
            "value": 1933,
            "unit": "allocs/op",
            "extra": "9242 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration",
            "value": 1883215,
            "unit": "ns/op\t 1501620 B/op\t   20835 allocs/op",
            "extra": "5494 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration - ns/op",
            "value": 1883215,
            "unit": "ns/op",
            "extra": "5494 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration - B/op",
            "value": 1501620,
            "unit": "B/op",
            "extra": "5494 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration - allocs/op",
            "value": 20835,
            "unit": "allocs/op",
            "extra": "5494 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume",
            "value": 33164,
            "unit": "ns/op\t   23766 B/op\t     280 allocs/op",
            "extra": "400359 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume - ns/op",
            "value": 33164,
            "unit": "ns/op",
            "extra": "400359 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume - B/op",
            "value": 23766,
            "unit": "B/op",
            "extra": "400359 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume - allocs/op",
            "value": 280,
            "unit": "allocs/op",
            "extra": "400359 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "2ff0161ea73fc6b678417591c7c0f9aef1a57c9d",
          "message": "chore(deps): bump github.com/rs/zerolog from 1.33.0 to 1.34.0 (#410)\n\n* chore(deps): bump github.com/rs/zerolog from 1.33.0 to 1.34.0\n\nBumps [github.com/rs/zerolog](https://github.com/rs/zerolog) from 1.33.0 to 1.34.0.\n- [Commits](https://github.com/rs/zerolog/compare/v1.33.0...v1.34.0)\n\n---\nupdated-dependencies:\n- dependency-name: github.com/rs/zerolog\n  dependency-type: direct:production\n  update-type: version-update:semver-minor\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\n\n* test: fix deprecated rand api\n\n---------\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>\nCo-authored-by: Adrien Aury <adrien.aury@cgi.com>",
          "timestamp": "2025-03-24T14:30:49+01:00",
          "tree_id": "0619e4fd7dbcd55c83605ff31bed21e6c53f41fc",
          "url": "https://github.com/CGI-FR/PIMO/commit/2ff0161ea73fc6b678417591c7c0f9aef1a57c9d"
        },
        "date": 1742823679448,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkPimoRun",
            "value": 21607,
            "unit": "ns/op\t   16634 B/op\t     144 allocs/op",
            "extra": "541816 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRun - ns/op",
            "value": 21607,
            "unit": "ns/op",
            "extra": "541816 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRun - B/op",
            "value": 16634,
            "unit": "B/op",
            "extra": "541816 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRun - allocs/op",
            "value": 144,
            "unit": "allocs/op",
            "extra": "541816 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge",
            "value": 1209916,
            "unit": "ns/op\t  520806 B/op\t    1933 allocs/op",
            "extra": "9277 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge - ns/op",
            "value": 1209916,
            "unit": "ns/op",
            "extra": "9277 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge - B/op",
            "value": 520806,
            "unit": "B/op",
            "extra": "9277 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge - allocs/op",
            "value": 1933,
            "unit": "allocs/op",
            "extra": "9277 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration",
            "value": 1939197,
            "unit": "ns/op\t 1501610 B/op\t   20835 allocs/op",
            "extra": "5422 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration - ns/op",
            "value": 1939197,
            "unit": "ns/op",
            "extra": "5422 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration - B/op",
            "value": 1501610,
            "unit": "B/op",
            "extra": "5422 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration - allocs/op",
            "value": 20835,
            "unit": "allocs/op",
            "extra": "5422 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume",
            "value": 33292,
            "unit": "ns/op\t   23787 B/op\t     280 allocs/op",
            "extra": "397119 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume - ns/op",
            "value": 33292,
            "unit": "ns/op",
            "extra": "397119 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume - B/op",
            "value": 23787,
            "unit": "B/op",
            "extra": "397119 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume - allocs/op",
            "value": 280,
            "unit": "allocs/op",
            "extra": "397119 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "44274230+adrienaury@users.noreply.github.com",
            "name": "Adrien Aury",
            "username": "adrienaury"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "c778c3df28b87fd388f4b05910a350d6e64e5e0f",
          "message": "feat(mock): proxy and server auth (#412)\n\n* chore: upgrade actions checkout v4\n\n* feat(mock): add proxy, proxy-user and user flags\n\n* feat(mock): add insecure flag",
          "timestamp": "2025-03-24T16:00:23+01:00",
          "tree_id": "a70c262a32726a5c2ad4cb67e37e9c6c9395858e",
          "url": "https://github.com/CGI-FR/PIMO/commit/c778c3df28b87fd388f4b05910a350d6e64e5e0f"
        },
        "date": 1742829117038,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkPimoRun",
            "value": 21444,
            "unit": "ns/op\t   16634 B/op\t     144 allocs/op",
            "extra": "540760 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRun - ns/op",
            "value": 21444,
            "unit": "ns/op",
            "extra": "540760 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRun - B/op",
            "value": 16634,
            "unit": "B/op",
            "extra": "540760 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRun - allocs/op",
            "value": 144,
            "unit": "allocs/op",
            "extra": "540760 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge",
            "value": 1219323,
            "unit": "ns/op\t  520823 B/op\t    1933 allocs/op",
            "extra": "9127 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge - ns/op",
            "value": 1219323,
            "unit": "ns/op",
            "extra": "9127 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge - B/op",
            "value": 520823,
            "unit": "B/op",
            "extra": "9127 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge - allocs/op",
            "value": 1933,
            "unit": "allocs/op",
            "extra": "9127 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration",
            "value": 1859205,
            "unit": "ns/op\t 1501499 B/op\t   20834 allocs/op",
            "extra": "6332 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration - ns/op",
            "value": 1859205,
            "unit": "ns/op",
            "extra": "6332 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration - B/op",
            "value": 1501499,
            "unit": "B/op",
            "extra": "6332 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration - allocs/op",
            "value": 20834,
            "unit": "allocs/op",
            "extra": "6332 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume",
            "value": 34476,
            "unit": "ns/op\t   23819 B/op\t     280 allocs/op",
            "extra": "392030 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume - ns/op",
            "value": 34476,
            "unit": "ns/op",
            "extra": "392030 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume - B/op",
            "value": 23819,
            "unit": "B/op",
            "extra": "392030 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume - allocs/op",
            "value": 280,
            "unit": "allocs/op",
            "extra": "392030 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "44274230+adrienaury@users.noreply.github.com",
            "name": "Adrien Aury",
            "username": "adrienaury"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "c98c9f7127805ea6e37ab4168522ad6c58896abd",
          "message": "fix(repeat): memory leak (#413)\n\n* test: add repeat non regression test\n\n* fix(profiler): recognize mem keyword\n\n* refactor(process): wip! rewrite processor with go iterators\n\n* refactor(process): wip! impact pipeline api\n\n* refactor(process): wip! dry queue\n\n* refactor(process): wip! deprecate repeater process\n\n* refactor(process): wip! fix failed unit tests\n\n* refactor(process): wip! fix wasm build\n\n* refactor(process): wip! fix caches\n\n* refactor(process): wip! fix conversion with non dict selector\n\n* refactor(process): wip! fix wasm build\n\n* refactor(process): wip! repeat until and while\n\n* refactor(process): wip! refactor until and while\n\n* refactor(process): wip! rollback repeatCondition\n\n* refactor(process): wip! rollback repeater\n\n* refactor(process): wip! fix TempSource\n\n* refactor(process): wip! fix repeat while\n\n* refactor(process): changelog\n\n* refactor(repeat): cleanup unused code",
          "timestamp": "2025-03-26T14:57:12+01:00",
          "tree_id": "0ef76a089d6ebe7c4398f534f1987a9691d07aa5",
          "url": "https://github.com/CGI-FR/PIMO/commit/c98c9f7127805ea6e37ab4168522ad6c58896abd"
        },
        "date": 1742998070474,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkPimoRun",
            "value": 24772,
            "unit": "ns/op\t   16953 B/op\t     154 allocs/op",
            "extra": "472077 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRun - ns/op",
            "value": 24772,
            "unit": "ns/op",
            "extra": "472077 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRun - B/op",
            "value": 16953,
            "unit": "B/op",
            "extra": "472077 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRun - allocs/op",
            "value": 154,
            "unit": "allocs/op",
            "extra": "472077 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge",
            "value": 1306174,
            "unit": "ns/op\t  567811 B/op\t    1957 allocs/op",
            "extra": "9033 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge - ns/op",
            "value": 1306174,
            "unit": "ns/op",
            "extra": "9033 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge - B/op",
            "value": 567811,
            "unit": "B/op",
            "extra": "9033 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge - allocs/op",
            "value": 1957,
            "unit": "allocs/op",
            "extra": "9033 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration",
            "value": 2079580,
            "unit": "ns/op\t 1515596 B/op\t   20850 allocs/op",
            "extra": "5734 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration - ns/op",
            "value": 2079580,
            "unit": "ns/op",
            "extra": "5734 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration - B/op",
            "value": 1515596,
            "unit": "B/op",
            "extra": "5734 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration - allocs/op",
            "value": 20850,
            "unit": "allocs/op",
            "extra": "5734 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume",
            "value": 33073,
            "unit": "ns/op\t   23839 B/op\t     280 allocs/op",
            "extra": "389016 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume - ns/op",
            "value": 33073,
            "unit": "ns/op",
            "extra": "389016 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume - B/op",
            "value": 23839,
            "unit": "B/op",
            "extra": "389016 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume - allocs/op",
            "value": 280,
            "unit": "allocs/op",
            "extra": "389016 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "44274230+adrienaury@users.noreply.github.com",
            "name": "Adrien Aury",
            "username": "adrienaury"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "5b024f18fa245897e0ca88396fd3ead5866a528e",
          "message": "fix: mask pipe inject root (#426)",
          "timestamp": "2025-06-12T10:16:43+02:00",
          "tree_id": "0a4fde3bb750c1796a92eb6b2338c8d3c74ed7e1",
          "url": "https://github.com/CGI-FR/PIMO/commit/5b024f18fa245897e0ca88396fd3ead5866a528e"
        },
        "date": 1749716849380,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkPimoRun",
            "value": 25054,
            "unit": "ns/op\t   16954 B/op\t     154 allocs/op",
            "extra": "468717 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRun - ns/op",
            "value": 25054,
            "unit": "ns/op",
            "extra": "468717 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRun - B/op",
            "value": 16954,
            "unit": "B/op",
            "extra": "468717 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRun - allocs/op",
            "value": 154,
            "unit": "allocs/op",
            "extra": "468717 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge",
            "value": 1322962,
            "unit": "ns/op\t  567121 B/op\t    1957 allocs/op",
            "extra": "8917 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge - ns/op",
            "value": 1322962,
            "unit": "ns/op",
            "extra": "8917 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge - B/op",
            "value": 567121,
            "unit": "B/op",
            "extra": "8917 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge - allocs/op",
            "value": 1957,
            "unit": "allocs/op",
            "extra": "8917 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration",
            "value": 2093487,
            "unit": "ns/op\t 1514030 B/op\t   20850 allocs/op",
            "extra": "5653 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration - ns/op",
            "value": 2093487,
            "unit": "ns/op",
            "extra": "5653 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration - B/op",
            "value": 1514030,
            "unit": "B/op",
            "extra": "5653 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration - allocs/op",
            "value": 20850,
            "unit": "allocs/op",
            "extra": "5653 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume",
            "value": 33773,
            "unit": "ns/op\t   23769 B/op\t     280 allocs/op",
            "extra": "399889 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume - ns/op",
            "value": 33773,
            "unit": "ns/op",
            "extra": "399889 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume - B/op",
            "value": 23769,
            "unit": "B/op",
            "extra": "399889 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume - allocs/op",
            "value": 280,
            "unit": "allocs/op",
            "extra": "399889 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "cd9cf50af9a710b0bc9cc7105f170f493d2ae803",
          "message": "chore(deps): bump github.com/mattn/anko from 0.1.9 to 0.1.10 (#415)\n\nBumps [github.com/mattn/anko](https://github.com/mattn/anko) from 0.1.9 to 0.1.10.\n- [Commits](https://github.com/mattn/anko/compare/v0.1.9...v0.1.10)\n\n---\nupdated-dependencies:\n- dependency-name: github.com/mattn/anko\n  dependency-version: 0.1.10\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2025-06-12T10:33:46+02:00",
          "tree_id": "bdb428d32a8bca419614860e86f0f15b1df3f122",
          "url": "https://github.com/CGI-FR/PIMO/commit/cd9cf50af9a710b0bc9cc7105f170f493d2ae803"
        },
        "date": 1749717911112,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkPimoRun",
            "value": 24609,
            "unit": "ns/op\t   16956 B/op\t     154 allocs/op",
            "extra": "487690 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRun - ns/op",
            "value": 24609,
            "unit": "ns/op",
            "extra": "487690 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRun - B/op",
            "value": 16956,
            "unit": "B/op",
            "extra": "487690 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRun - allocs/op",
            "value": 154,
            "unit": "allocs/op",
            "extra": "487690 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge",
            "value": 1256370,
            "unit": "ns/op\t  566933 B/op\t    1957 allocs/op",
            "extra": "9310 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge - ns/op",
            "value": 1256370,
            "unit": "ns/op",
            "extra": "9310 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge - B/op",
            "value": 566933,
            "unit": "B/op",
            "extra": "9310 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge - allocs/op",
            "value": 1957,
            "unit": "allocs/op",
            "extra": "9310 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration",
            "value": 2053554,
            "unit": "ns/op\t 1516166 B/op\t   20851 allocs/op",
            "extra": "5611 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration - ns/op",
            "value": 2053554,
            "unit": "ns/op",
            "extra": "5611 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration - B/op",
            "value": 1516166,
            "unit": "B/op",
            "extra": "5611 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration - allocs/op",
            "value": 20851,
            "unit": "allocs/op",
            "extra": "5611 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume",
            "value": 33488,
            "unit": "ns/op\t   23859 B/op\t     280 allocs/op",
            "extra": "386083 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume - ns/op",
            "value": 33488,
            "unit": "ns/op",
            "extra": "386083 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume - B/op",
            "value": 23859,
            "unit": "B/op",
            "extra": "386083 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume - allocs/op",
            "value": 280,
            "unit": "allocs/op",
            "extra": "386083 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "3e428a6e257ad1253b6e43e4ba87a844e9526297",
          "message": "chore(deps): bump golang.org/x/term from 0.30.0 to 0.32.0 (#420)\n\nBumps [golang.org/x/term](https://github.com/golang/term) from 0.30.0 to 0.32.0.\n- [Commits](https://github.com/golang/term/compare/v0.30.0...v0.32.0)\n\n---\nupdated-dependencies:\n- dependency-name: golang.org/x/term\n  dependency-version: 0.32.0\n  dependency-type: direct:production\n  update-type: version-update:semver-minor\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2025-06-12T10:45:54+02:00",
          "tree_id": "9e54354bc08fa95801061aa12996afc7651c59f8",
          "url": "https://github.com/CGI-FR/PIMO/commit/3e428a6e257ad1253b6e43e4ba87a844e9526297"
        },
        "date": 1749718598568,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkPimoRun",
            "value": 25862,
            "unit": "ns/op\t   16958 B/op\t     154 allocs/op",
            "extra": "464059 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRun - ns/op",
            "value": 25862,
            "unit": "ns/op",
            "extra": "464059 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRun - B/op",
            "value": 16958,
            "unit": "B/op",
            "extra": "464059 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRun - allocs/op",
            "value": 154,
            "unit": "allocs/op",
            "extra": "464059 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge",
            "value": 1336511,
            "unit": "ns/op\t  567159 B/op\t    1957 allocs/op",
            "extra": "8550 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge - ns/op",
            "value": 1336511,
            "unit": "ns/op",
            "extra": "8550 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge - B/op",
            "value": 567159,
            "unit": "B/op",
            "extra": "8550 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge - allocs/op",
            "value": 1957,
            "unit": "allocs/op",
            "extra": "8550 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration",
            "value": 2129771,
            "unit": "ns/op\t 1513629 B/op\t   20850 allocs/op",
            "extra": "5662 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration - ns/op",
            "value": 2129771,
            "unit": "ns/op",
            "extra": "5662 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration - B/op",
            "value": 1513629,
            "unit": "B/op",
            "extra": "5662 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration - allocs/op",
            "value": 20850,
            "unit": "allocs/op",
            "extra": "5662 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume",
            "value": 32361,
            "unit": "ns/op\t   23768 B/op\t     280 allocs/op",
            "extra": "400075 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume - ns/op",
            "value": 32361,
            "unit": "ns/op",
            "extra": "400075 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume - B/op",
            "value": 23768,
            "unit": "B/op",
            "extra": "400075 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume - allocs/op",
            "value": 280,
            "unit": "allocs/op",
            "extra": "400075 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "aee21053844e0c54c60ad9f931717c046887429d",
          "message": "chore(deps): bump github.com/goccy/go-yaml from 1.16.0 to 1.18.0 (#422)\n\nBumps [github.com/goccy/go-yaml](https://github.com/goccy/go-yaml) from 1.16.0 to 1.18.0.\n- [Release notes](https://github.com/goccy/go-yaml/releases)\n- [Changelog](https://github.com/goccy/go-yaml/blob/master/CHANGELOG.md)\n- [Commits](https://github.com/goccy/go-yaml/compare/v1.16.0...v1.18.0)\n\n---\nupdated-dependencies:\n- dependency-name: github.com/goccy/go-yaml\n  dependency-version: 1.18.0\n  dependency-type: direct:production\n  update-type: version-update:semver-minor\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2025-06-12T11:03:19+02:00",
          "tree_id": "a72f01b3fb35d9a79c43b47332b23bef635a0b77",
          "url": "https://github.com/CGI-FR/PIMO/commit/aee21053844e0c54c60ad9f931717c046887429d"
        },
        "date": 1749719626222,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkPimoRun",
            "value": 24729,
            "unit": "ns/op\t   16956 B/op\t     154 allocs/op",
            "extra": "483648 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRun - ns/op",
            "value": 24729,
            "unit": "ns/op",
            "extra": "483648 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRun - B/op",
            "value": 16956,
            "unit": "B/op",
            "extra": "483648 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRun - allocs/op",
            "value": 154,
            "unit": "allocs/op",
            "extra": "483648 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge",
            "value": 1283161,
            "unit": "ns/op\t  566747 B/op\t    1957 allocs/op",
            "extra": "9228 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge - ns/op",
            "value": 1283161,
            "unit": "ns/op",
            "extra": "9228 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge - B/op",
            "value": 566747,
            "unit": "B/op",
            "extra": "9228 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge - allocs/op",
            "value": 1957,
            "unit": "allocs/op",
            "extra": "9228 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration",
            "value": 2075763,
            "unit": "ns/op\t 1515260 B/op\t   20850 allocs/op",
            "extra": "5792 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration - ns/op",
            "value": 2075763,
            "unit": "ns/op",
            "extra": "5792 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration - B/op",
            "value": 1515260,
            "unit": "B/op",
            "extra": "5792 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration - allocs/op",
            "value": 20850,
            "unit": "allocs/op",
            "extra": "5792 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume",
            "value": 31570,
            "unit": "ns/op\t   23810 B/op\t     280 allocs/op",
            "extra": "393538 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume - ns/op",
            "value": 31570,
            "unit": "ns/op",
            "extra": "393538 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume - B/op",
            "value": 23810,
            "unit": "B/op",
            "extra": "393538 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume - allocs/op",
            "value": 280,
            "unit": "allocs/op",
            "extra": "393538 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "8a7e25ec66cfd4c1b0756ca4c1c09ca37019cc48",
          "message": "chore(deps): bump golang.org/x/crypto from 0.36.0 to 0.39.0 (#423)\n\nBumps [golang.org/x/crypto](https://github.com/golang/crypto) from 0.36.0 to 0.39.0.\n- [Commits](https://github.com/golang/crypto/compare/v0.36.0...v0.39.0)\n\n---\nupdated-dependencies:\n- dependency-name: golang.org/x/crypto\n  dependency-version: 0.39.0\n  dependency-type: direct:production\n  update-type: version-update:semver-minor\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2025-06-12T11:21:11+02:00",
          "tree_id": "032cdef5b2048a3d98e4c9d60573c3391460cca4",
          "url": "https://github.com/CGI-FR/PIMO/commit/8a7e25ec66cfd4c1b0756ca4c1c09ca37019cc48"
        },
        "date": 1749720692207,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkPimoRun",
            "value": 24759,
            "unit": "ns/op\t   16968 B/op\t     154 allocs/op",
            "extra": "484524 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRun - ns/op",
            "value": 24759,
            "unit": "ns/op",
            "extra": "484524 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRun - B/op",
            "value": 16968,
            "unit": "B/op",
            "extra": "484524 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRun - allocs/op",
            "value": 154,
            "unit": "allocs/op",
            "extra": "484524 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge",
            "value": 1260144,
            "unit": "ns/op\t  566947 B/op\t    1957 allocs/op",
            "extra": "9294 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge - ns/op",
            "value": 1260144,
            "unit": "ns/op",
            "extra": "9294 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge - B/op",
            "value": 566947,
            "unit": "B/op",
            "extra": "9294 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge - allocs/op",
            "value": 1957,
            "unit": "allocs/op",
            "extra": "9294 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration",
            "value": 2070600,
            "unit": "ns/op\t 1516073 B/op\t   20851 allocs/op",
            "extra": "5647 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration - ns/op",
            "value": 2070600,
            "unit": "ns/op",
            "extra": "5647 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration - B/op",
            "value": 1516073,
            "unit": "B/op",
            "extra": "5647 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration - allocs/op",
            "value": 20851,
            "unit": "allocs/op",
            "extra": "5647 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume",
            "value": 32486,
            "unit": "ns/op\t   23755 B/op\t     280 allocs/op",
            "extra": "402182 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume - ns/op",
            "value": 32486,
            "unit": "ns/op",
            "extra": "402182 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume - B/op",
            "value": 23755,
            "unit": "B/op",
            "extra": "402182 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume - allocs/op",
            "value": 280,
            "unit": "allocs/op",
            "extra": "402182 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "adrien.aury@cgi.com",
            "name": "Adrien Aury",
            "username": "adrienaury"
          },
          "committer": {
            "email": "adrien.aury@cgi.com",
            "name": "Adrien Aury",
            "username": "adrienaury"
          },
          "distinct": true,
          "id": "09c0aaef44ad375200e907ba4b6c4806fb937d4d",
          "message": "chore(release): push pimo-play to gh-pages branch",
          "timestamp": "2025-06-13T07:49:07Z",
          "tree_id": "3df703cc3cda8739a643d823dd35107679f4fff3",
          "url": "https://github.com/CGI-FR/PIMO/commit/09c0aaef44ad375200e907ba4b6c4806fb937d4d"
        },
        "date": 1749801595560,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkPimoRun",
            "value": 25383,
            "unit": "ns/op\t   16960 B/op\t     154 allocs/op",
            "extra": "470294 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRun - ns/op",
            "value": 25383,
            "unit": "ns/op",
            "extra": "470294 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRun - B/op",
            "value": 16960,
            "unit": "B/op",
            "extra": "470294 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRun - allocs/op",
            "value": 154,
            "unit": "allocs/op",
            "extra": "470294 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge",
            "value": 1323626,
            "unit": "ns/op\t  566986 B/op\t    1957 allocs/op",
            "extra": "8770 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge - ns/op",
            "value": 1323626,
            "unit": "ns/op",
            "extra": "8770 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge - B/op",
            "value": 566986,
            "unit": "B/op",
            "extra": "8770 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge - allocs/op",
            "value": 1957,
            "unit": "allocs/op",
            "extra": "8770 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration",
            "value": 2102144,
            "unit": "ns/op\t 1513301 B/op\t   20850 allocs/op",
            "extra": "5542 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration - ns/op",
            "value": 2102144,
            "unit": "ns/op",
            "extra": "5542 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration - B/op",
            "value": 1513301,
            "unit": "B/op",
            "extra": "5542 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration - allocs/op",
            "value": 20850,
            "unit": "allocs/op",
            "extra": "5542 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume",
            "value": 32768,
            "unit": "ns/op\t   23824 B/op\t     280 allocs/op",
            "extra": "391374 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume - ns/op",
            "value": 32768,
            "unit": "ns/op",
            "extra": "391374 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume - B/op",
            "value": 23824,
            "unit": "B/op",
            "extra": "391374 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume - allocs/op",
            "value": 280,
            "unit": "allocs/op",
            "extra": "391374 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "7a8be2e4165ed6e27f27d65ca6f1499969a421f2",
          "message": "chore(deps): bump mermaid from 9.1.4 to 10.9.3 in /web/play (#429)\n\nBumps [mermaid](https://github.com/mermaid-js/mermaid) from 9.1.4 to 10.9.3.\n- [Release notes](https://github.com/mermaid-js/mermaid/releases)\n- [Changelog](https://github.com/mermaid-js/mermaid/blob/develop/CHANGELOG.md)\n- [Commits](https://github.com/mermaid-js/mermaid/compare/9.1.4...v10.9.3)\n\n---\nupdated-dependencies:\n- dependency-name: mermaid\n  dependency-version: 10.9.3\n  dependency-type: direct:production\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2025-06-13T17:27:55+02:00",
          "tree_id": "d22e4222a2d3ecfea354a91f535c7b90dc66128e",
          "url": "https://github.com/CGI-FR/PIMO/commit/7a8be2e4165ed6e27f27d65ca6f1499969a421f2"
        },
        "date": 1749829152158,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkPimoRun",
            "value": 24710,
            "unit": "ns/op\t   16954 B/op\t     154 allocs/op",
            "extra": "484449 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRun - ns/op",
            "value": 24710,
            "unit": "ns/op",
            "extra": "484449 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRun - B/op",
            "value": 16954,
            "unit": "B/op",
            "extra": "484449 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRun - allocs/op",
            "value": 154,
            "unit": "allocs/op",
            "extra": "484449 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge",
            "value": 1261443,
            "unit": "ns/op\t  567144 B/op\t    1957 allocs/op",
            "extra": "9313 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge - ns/op",
            "value": 1261443,
            "unit": "ns/op",
            "extra": "9313 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge - B/op",
            "value": 567144,
            "unit": "B/op",
            "extra": "9313 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge - allocs/op",
            "value": 1957,
            "unit": "allocs/op",
            "extra": "9313 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration",
            "value": 2052920,
            "unit": "ns/op\t 1515419 B/op\t   20850 allocs/op",
            "extra": "5746 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration - ns/op",
            "value": 2052920,
            "unit": "ns/op",
            "extra": "5746 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration - B/op",
            "value": 1515419,
            "unit": "B/op",
            "extra": "5746 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration - allocs/op",
            "value": 20850,
            "unit": "allocs/op",
            "extra": "5746 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume",
            "value": 32004,
            "unit": "ns/op\t   23802 B/op\t     280 allocs/op",
            "extra": "394704 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume - ns/op",
            "value": 32004,
            "unit": "ns/op",
            "extra": "394704 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume - B/op",
            "value": 23802,
            "unit": "B/op",
            "extra": "394704 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume - allocs/op",
            "value": 280,
            "unit": "allocs/op",
            "extra": "394704 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "53f0c3683f0bfe1119dbd82c40883fa9a640a1d7",
          "message": "chore(deps): bump rollup from 2.79.1 to 2.79.2 in /web/play (#430)\n\nBumps [rollup](https://github.com/rollup/rollup) from 2.79.1 to 2.79.2.\n- [Release notes](https://github.com/rollup/rollup/releases)\n- [Changelog](https://github.com/rollup/rollup/blob/master/CHANGELOG.md)\n- [Commits](https://github.com/rollup/rollup/compare/v2.79.1...v2.79.2)\n\n---\nupdated-dependencies:\n- dependency-name: rollup\n  dependency-version: 2.79.2\n  dependency-type: indirect\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2025-06-13T17:42:17+02:00",
          "tree_id": "12eddc6f5fa22b6e62fc2a785495b90bb952d3c2",
          "url": "https://github.com/CGI-FR/PIMO/commit/53f0c3683f0bfe1119dbd82c40883fa9a640a1d7"
        },
        "date": 1749830007070,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkPimoRun",
            "value": 24772,
            "unit": "ns/op\t   16954 B/op\t     154 allocs/op",
            "extra": "487592 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRun - ns/op",
            "value": 24772,
            "unit": "ns/op",
            "extra": "487592 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRun - B/op",
            "value": 16954,
            "unit": "B/op",
            "extra": "487592 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRun - allocs/op",
            "value": 154,
            "unit": "allocs/op",
            "extra": "487592 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge",
            "value": 1268521,
            "unit": "ns/op\t  568714 B/op\t    1957 allocs/op",
            "extra": "8902 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge - ns/op",
            "value": 1268521,
            "unit": "ns/op",
            "extra": "8902 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge - B/op",
            "value": 568714,
            "unit": "B/op",
            "extra": "8902 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge - allocs/op",
            "value": 1957,
            "unit": "allocs/op",
            "extra": "8902 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration",
            "value": 2065741,
            "unit": "ns/op\t 1516003 B/op\t   20851 allocs/op",
            "extra": "5703 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration - ns/op",
            "value": 2065741,
            "unit": "ns/op",
            "extra": "5703 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration - B/op",
            "value": 1516003,
            "unit": "B/op",
            "extra": "5703 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration - allocs/op",
            "value": 20851,
            "unit": "allocs/op",
            "extra": "5703 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume",
            "value": 33086,
            "unit": "ns/op\t   23849 B/op\t     280 allocs/op",
            "extra": "387516 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume - ns/op",
            "value": 33086,
            "unit": "ns/op",
            "extra": "387516 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume - B/op",
            "value": 23849,
            "unit": "B/op",
            "extra": "387516 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume - allocs/op",
            "value": 280,
            "unit": "allocs/op",
            "extra": "387516 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "dd136346bbd21991b6b0ecd3a5bdf73dc6ba010a",
          "message": "chore(deps): bump github.com/labstack/echo/v4 from 4.13.3 to 4.13.4 (#427)\n\nBumps [github.com/labstack/echo/v4](https://github.com/labstack/echo) from 4.13.3 to 4.13.4.\n- [Release notes](https://github.com/labstack/echo/releases)\n- [Changelog](https://github.com/labstack/echo/blob/master/CHANGELOG.md)\n- [Commits](https://github.com/labstack/echo/compare/v4.13.3...v4.13.4)\n\n---\nupdated-dependencies:\n- dependency-name: github.com/labstack/echo/v4\n  dependency-version: 4.13.4\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2025-06-20T09:58:25+02:00",
          "tree_id": "31a7a8d3413499c47b53534fded96a3fa301dbcf",
          "url": "https://github.com/CGI-FR/PIMO/commit/dd136346bbd21991b6b0ecd3a5bdf73dc6ba010a"
        },
        "date": 1750406982325,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkPimoRun",
            "value": 24558,
            "unit": "ns/op\t   16956 B/op\t     154 allocs/op",
            "extra": "486405 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRun - ns/op",
            "value": 24558,
            "unit": "ns/op",
            "extra": "486405 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRun - B/op",
            "value": 16956,
            "unit": "B/op",
            "extra": "486405 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRun - allocs/op",
            "value": 154,
            "unit": "allocs/op",
            "extra": "486405 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge",
            "value": 1277287,
            "unit": "ns/op\t  566997 B/op\t    1957 allocs/op",
            "extra": "9472 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge - ns/op",
            "value": 1277287,
            "unit": "ns/op",
            "extra": "9472 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge - B/op",
            "value": 566997,
            "unit": "B/op",
            "extra": "9472 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge - allocs/op",
            "value": 1957,
            "unit": "allocs/op",
            "extra": "9472 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration",
            "value": 2066404,
            "unit": "ns/op\t 1515460 B/op\t   20850 allocs/op",
            "extra": "5712 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration - ns/op",
            "value": 2066404,
            "unit": "ns/op",
            "extra": "5712 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration - B/op",
            "value": 1515460,
            "unit": "B/op",
            "extra": "5712 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration - allocs/op",
            "value": 20850,
            "unit": "allocs/op",
            "extra": "5712 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume",
            "value": 32101,
            "unit": "ns/op\t   23801 B/op\t     280 allocs/op",
            "extra": "394909 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume - ns/op",
            "value": 32101,
            "unit": "ns/op",
            "extra": "394909 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume - B/op",
            "value": 23801,
            "unit": "B/op",
            "extra": "394909 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume - allocs/op",
            "value": 280,
            "unit": "allocs/op",
            "extra": "394909 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "cd1752d5795c7121c84516250e9586448966b22c",
          "message": "chore(deps): bump github.com/spf13/cast from 1.7.1 to 1.9.2 (#428)\n\nBumps [github.com/spf13/cast](https://github.com/spf13/cast) from 1.7.1 to 1.9.2.\n- [Release notes](https://github.com/spf13/cast/releases)\n- [Commits](https://github.com/spf13/cast/compare/v1.7.1...v1.9.2)\n\n---\nupdated-dependencies:\n- dependency-name: github.com/spf13/cast\n  dependency-version: 1.9.2\n  dependency-type: direct:production\n  update-type: version-update:semver-minor\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2025-06-20T10:11:19+02:00",
          "tree_id": "ff194bf80d4965696fd5c29bbc69109dff301947",
          "url": "https://github.com/CGI-FR/PIMO/commit/cd1752d5795c7121c84516250e9586448966b22c"
        },
        "date": 1750407739243,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkPimoRun",
            "value": 24433,
            "unit": "ns/op\t   16935 B/op\t     154 allocs/op",
            "extra": "491293 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRun - ns/op",
            "value": 24433,
            "unit": "ns/op",
            "extra": "491293 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRun - B/op",
            "value": 16935,
            "unit": "B/op",
            "extra": "491293 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRun - allocs/op",
            "value": 154,
            "unit": "allocs/op",
            "extra": "491293 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge",
            "value": 1264697,
            "unit": "ns/op\t  566834 B/op\t    1957 allocs/op",
            "extra": "9198 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge - ns/op",
            "value": 1264697,
            "unit": "ns/op",
            "extra": "9198 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge - B/op",
            "value": 566834,
            "unit": "B/op",
            "extra": "9198 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge - allocs/op",
            "value": 1957,
            "unit": "allocs/op",
            "extra": "9198 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration",
            "value": 2065662,
            "unit": "ns/op\t 1515961 B/op\t   20851 allocs/op",
            "extra": "5755 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration - ns/op",
            "value": 2065662,
            "unit": "ns/op",
            "extra": "5755 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration - B/op",
            "value": 1515961,
            "unit": "B/op",
            "extra": "5755 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration - allocs/op",
            "value": 20851,
            "unit": "allocs/op",
            "extra": "5755 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume",
            "value": 32386,
            "unit": "ns/op\t   23867 B/op\t     280 allocs/op",
            "extra": "384777 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume - ns/op",
            "value": 32386,
            "unit": "ns/op",
            "extra": "384777 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume - B/op",
            "value": 23867,
            "unit": "B/op",
            "extra": "384777 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume - allocs/op",
            "value": 280,
            "unit": "allocs/op",
            "extra": "384777 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "44274230+adrienaury@users.noreply.github.com",
            "name": "Adrien Aury",
            "username": "adrienaury"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "4b24cb1412a33af65119cc3eec1271e125c37c8c",
          "message": "fix(hashincsv): should not be salted by jsonpath (#434)\n\n* fix(hashincsv): do not salt seed with jsonpath\n\n* fix: grammatical errors in comment\n\nCo-authored-by: Copilot <175728472+Copilot@users.noreply.github.com>\n\n* fix: remove unused code\n\nCo-authored-by: Copilot <175728472+Copilot@users.noreply.github.com>\n\n* fix(hashincsv): should not be salted by jsonpath\n\n* docs: update changelog\n\n---------\n\nCo-authored-by: Copilot <175728472+Copilot@users.noreply.github.com>",
          "timestamp": "2025-07-16T18:02:26+02:00",
          "tree_id": "e684fb78c1348376a2019407d3e5d6b97cd6c9bb",
          "url": "https://github.com/CGI-FR/PIMO/commit/4b24cb1412a33af65119cc3eec1271e125c37c8c"
        },
        "date": 1752682451683,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkPimoRun",
            "value": 25670,
            "unit": "ns/op\t   16931 B/op\t     154 allocs/op",
            "extra": "463623 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRun - ns/op",
            "value": 25670,
            "unit": "ns/op",
            "extra": "463623 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRun - B/op",
            "value": 16931,
            "unit": "B/op",
            "extra": "463623 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRun - allocs/op",
            "value": 154,
            "unit": "allocs/op",
            "extra": "463623 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge",
            "value": 1317430,
            "unit": "ns/op\t  550319 B/op\t    1952 allocs/op",
            "extra": "8936 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge - ns/op",
            "value": 1317430,
            "unit": "ns/op",
            "extra": "8936 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge - B/op",
            "value": 550319,
            "unit": "B/op",
            "extra": "8936 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge - allocs/op",
            "value": 1952,
            "unit": "allocs/op",
            "extra": "8936 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration",
            "value": 2188690,
            "unit": "ns/op\t 1512424 B/op\t   20850 allocs/op",
            "extra": "5247 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration - ns/op",
            "value": 2188690,
            "unit": "ns/op",
            "extra": "5247 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration - B/op",
            "value": 1512424,
            "unit": "B/op",
            "extra": "5247 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration - allocs/op",
            "value": 20850,
            "unit": "allocs/op",
            "extra": "5247 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume",
            "value": 36163,
            "unit": "ns/op\t   23994 B/op\t     280 allocs/op",
            "extra": "366804 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume - ns/op",
            "value": 36163,
            "unit": "ns/op",
            "extra": "366804 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume - B/op",
            "value": 23994,
            "unit": "B/op",
            "extra": "366804 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume - allocs/op",
            "value": 280,
            "unit": "allocs/op",
            "extra": "366804 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "c9277eaa4de6c69b44a6842979b0a61c9fbd191e",
          "message": "chore(deps): bump golang.org/x/text from 0.26.0 to 0.27.0 (#431)\n\nBumps [golang.org/x/text](https://github.com/golang/text) from 0.26.0 to 0.27.0.\n- [Release notes](https://github.com/golang/text/releases)\n- [Commits](https://github.com/golang/text/compare/v0.26.0...v0.27.0)\n\n---\nupdated-dependencies:\n- dependency-name: golang.org/x/text\n  dependency-version: 0.27.0\n  dependency-type: direct:production\n  update-type: version-update:semver-minor\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2025-07-16T19:46:01+02:00",
          "tree_id": "baea15f094407dfe70fe3e942bfb4537cd48aeb5",
          "url": "https://github.com/CGI-FR/PIMO/commit/c9277eaa4de6c69b44a6842979b0a61c9fbd191e"
        },
        "date": 1752688658592,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkPimoRun",
            "value": 25162,
            "unit": "ns/op\t   16958 B/op\t     154 allocs/op",
            "extra": "484201 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRun - ns/op",
            "value": 25162,
            "unit": "ns/op",
            "extra": "484201 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRun - B/op",
            "value": 16958,
            "unit": "B/op",
            "extra": "484201 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRun - allocs/op",
            "value": 154,
            "unit": "allocs/op",
            "extra": "484201 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge",
            "value": 1262254,
            "unit": "ns/op\t  551199 B/op\t    1952 allocs/op",
            "extra": "9154 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge - ns/op",
            "value": 1262254,
            "unit": "ns/op",
            "extra": "9154 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge - B/op",
            "value": 551199,
            "unit": "B/op",
            "extra": "9154 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge - allocs/op",
            "value": 1952,
            "unit": "allocs/op",
            "extra": "9154 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration",
            "value": 2123982,
            "unit": "ns/op\t 1513527 B/op\t   20850 allocs/op",
            "extra": "5392 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration - ns/op",
            "value": 2123982,
            "unit": "ns/op",
            "extra": "5392 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration - B/op",
            "value": 1513527,
            "unit": "B/op",
            "extra": "5392 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration - allocs/op",
            "value": 20850,
            "unit": "allocs/op",
            "extra": "5392 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume",
            "value": 33500,
            "unit": "ns/op\t   23935 B/op\t     280 allocs/op",
            "extra": "375064 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume - ns/op",
            "value": 33500,
            "unit": "ns/op",
            "extra": "375064 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume - B/op",
            "value": 23935,
            "unit": "B/op",
            "extra": "375064 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume - allocs/op",
            "value": 280,
            "unit": "allocs/op",
            "extra": "375064 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "cf155745afa59e01cc4c253323715025636ef11c",
          "message": "chore(deps): bump golang.org/x/term from 0.32.0 to 0.33.0 (#432)\n\nBumps [golang.org/x/term](https://github.com/golang/term) from 0.32.0 to 0.33.0.\n- [Commits](https://github.com/golang/term/compare/v0.32.0...v0.33.0)\n\n---\nupdated-dependencies:\n- dependency-name: golang.org/x/term\n  dependency-version: 0.33.0\n  dependency-type: direct:production\n  update-type: version-update:semver-minor\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2025-07-16T20:19:52+02:00",
          "tree_id": "840b7e49fa1ce4e8cf2d5ef788dcfef4a2bb3341",
          "url": "https://github.com/CGI-FR/PIMO/commit/cf155745afa59e01cc4c253323715025636ef11c"
        },
        "date": 1752690677784,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkPimoRun",
            "value": 25365,
            "unit": "ns/op\t   16952 B/op\t     154 allocs/op",
            "extra": "469743 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRun - ns/op",
            "value": 25365,
            "unit": "ns/op",
            "extra": "469743 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRun - B/op",
            "value": 16952,
            "unit": "B/op",
            "extra": "469743 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRun - allocs/op",
            "value": 154,
            "unit": "allocs/op",
            "extra": "469743 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge",
            "value": 1285464,
            "unit": "ns/op\t  551606 B/op\t    1952 allocs/op",
            "extra": "9337 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge - ns/op",
            "value": 1285464,
            "unit": "ns/op",
            "extra": "9337 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge - B/op",
            "value": 551606,
            "unit": "B/op",
            "extra": "9337 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge - allocs/op",
            "value": 1952,
            "unit": "allocs/op",
            "extra": "9337 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration",
            "value": 2126596,
            "unit": "ns/op\t 1512808 B/op\t   20850 allocs/op",
            "extra": "5480 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration - ns/op",
            "value": 2126596,
            "unit": "ns/op",
            "extra": "5480 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration - B/op",
            "value": 1512808,
            "unit": "B/op",
            "extra": "5480 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration - allocs/op",
            "value": 20850,
            "unit": "allocs/op",
            "extra": "5480 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume",
            "value": 32483,
            "unit": "ns/op\t   23901 B/op\t     280 allocs/op",
            "extra": "379915 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume - ns/op",
            "value": 32483,
            "unit": "ns/op",
            "extra": "379915 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume - B/op",
            "value": 23901,
            "unit": "B/op",
            "extra": "379915 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume - allocs/op",
            "value": 280,
            "unit": "allocs/op",
            "extra": "379915 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "0b8ba5fac04c6f5117dfbaf6bcb3f78696c615cc",
          "message": "chore(deps): bump golang.org/x/crypto from 0.39.0 to 0.40.0 (#433)\n\n---\nupdated-dependencies:\n- dependency-name: golang.org/x/crypto\n  dependency-version: 0.40.0\n  dependency-type: direct:production\n  update-type: version-update:semver-minor\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2025-07-16T20:37:12+02:00",
          "tree_id": "aa3239e9f9885130de6476e09f64d74853f07e21",
          "url": "https://github.com/CGI-FR/PIMO/commit/0b8ba5fac04c6f5117dfbaf6bcb3f78696c615cc"
        },
        "date": 1752691701452,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkPimoRun",
            "value": 25167,
            "unit": "ns/op\t   16959 B/op\t     154 allocs/op",
            "extra": "460407 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRun - ns/op",
            "value": 25167,
            "unit": "ns/op",
            "extra": "460407 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRun - B/op",
            "value": 16959,
            "unit": "B/op",
            "extra": "460407 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRun - allocs/op",
            "value": 154,
            "unit": "allocs/op",
            "extra": "460407 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge",
            "value": 1242486,
            "unit": "ns/op\t  550918 B/op\t    1953 allocs/op",
            "extra": "9532 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge - ns/op",
            "value": 1242486,
            "unit": "ns/op",
            "extra": "9532 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge - B/op",
            "value": 550918,
            "unit": "B/op",
            "extra": "9532 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge - allocs/op",
            "value": 1953,
            "unit": "allocs/op",
            "extra": "9532 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration",
            "value": 2097174,
            "unit": "ns/op\t 1514102 B/op\t   20850 allocs/op",
            "extra": "5689 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration - ns/op",
            "value": 2097174,
            "unit": "ns/op",
            "extra": "5689 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration - B/op",
            "value": 1514102,
            "unit": "B/op",
            "extra": "5689 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration - allocs/op",
            "value": 20850,
            "unit": "allocs/op",
            "extra": "5689 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume",
            "value": 32833,
            "unit": "ns/op\t   23942 B/op\t     280 allocs/op",
            "extra": "373975 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume - ns/op",
            "value": 32833,
            "unit": "ns/op",
            "extra": "373975 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume - B/op",
            "value": 23942,
            "unit": "B/op",
            "extra": "373975 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume - allocs/op",
            "value": 280,
            "unit": "allocs/op",
            "extra": "373975 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "41c23d44b5449e2c81a0bc444239727d8dba27c8",
          "message": "chore(deps): bump github.com/spf13/cobra from 1.9.1 to 1.10.1 (#440)\n\nBumps [github.com/spf13/cobra](https://github.com/spf13/cobra) from 1.9.1 to 1.10.1.\n- [Release notes](https://github.com/spf13/cobra/releases)\n- [Commits](https://github.com/spf13/cobra/compare/v1.9.1...v1.10.1)\n\n---\nupdated-dependencies:\n- dependency-name: github.com/spf13/cobra\n  dependency-version: 1.10.1\n  dependency-type: direct:production\n  update-type: version-update:semver-minor\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2025-09-17T09:44:50+02:00",
          "tree_id": "f7e20d9544f5f9e02680c72cadccc1cf1b6dd719",
          "url": "https://github.com/CGI-FR/PIMO/commit/41c23d44b5449e2c81a0bc444239727d8dba27c8"
        },
        "date": 1758095760606,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkPimoRun",
            "value": 24714,
            "unit": "ns/op\t   16956 B/op\t     154 allocs/op",
            "extra": "483255 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRun - ns/op",
            "value": 24714,
            "unit": "ns/op",
            "extra": "483255 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRun - B/op",
            "value": 16956,
            "unit": "B/op",
            "extra": "483255 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRun - allocs/op",
            "value": 154,
            "unit": "allocs/op",
            "extra": "483255 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge",
            "value": 1217504,
            "unit": "ns/op\t  552318 B/op\t    1953 allocs/op",
            "extra": "9626 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge - ns/op",
            "value": 1217504,
            "unit": "ns/op",
            "extra": "9626 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge - B/op",
            "value": 552318,
            "unit": "B/op",
            "extra": "9626 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge - allocs/op",
            "value": 1953,
            "unit": "allocs/op",
            "extra": "9626 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration",
            "value": 2066452,
            "unit": "ns/op\t 1515586 B/op\t   20850 allocs/op",
            "extra": "5661 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration - ns/op",
            "value": 2066452,
            "unit": "ns/op",
            "extra": "5661 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration - B/op",
            "value": 1515586,
            "unit": "B/op",
            "extra": "5661 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration - allocs/op",
            "value": 20850,
            "unit": "allocs/op",
            "extra": "5661 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume",
            "value": 32345,
            "unit": "ns/op\t   23855 B/op\t     280 allocs/op",
            "extra": "386623 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume - ns/op",
            "value": 32345,
            "unit": "ns/op",
            "extra": "386623 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume - B/op",
            "value": 23855,
            "unit": "B/op",
            "extra": "386623 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume - allocs/op",
            "value": 280,
            "unit": "allocs/op",
            "extra": "386623 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "320354d4b16d5532eb49b8b51a915aad848d262d",
          "message": "chore(deps): bump golang.org/x/term from 0.33.0 to 0.35.0 (#441)\n\nBumps [golang.org/x/term](https://github.com/golang/term) from 0.33.0 to 0.35.0.\n- [Commits](https://github.com/golang/term/compare/v0.33.0...v0.35.0)\n\n---\nupdated-dependencies:\n- dependency-name: golang.org/x/term\n  dependency-version: 0.35.0\n  dependency-type: direct:production\n  update-type: version-update:semver-minor\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2025-09-17T09:59:07+02:00",
          "tree_id": "5565193d0b08f49ee3b1431f9cb3e18c525c9f57",
          "url": "https://github.com/CGI-FR/PIMO/commit/320354d4b16d5532eb49b8b51a915aad848d262d"
        },
        "date": 1758096607862,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkPimoRun",
            "value": 25008,
            "unit": "ns/op\t   16959 B/op\t     154 allocs/op",
            "extra": "481152 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRun - ns/op",
            "value": 25008,
            "unit": "ns/op",
            "extra": "481152 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRun - B/op",
            "value": 16959,
            "unit": "B/op",
            "extra": "481152 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRun - allocs/op",
            "value": 154,
            "unit": "allocs/op",
            "extra": "481152 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge",
            "value": 1220502,
            "unit": "ns/op\t  550145 B/op\t    1952 allocs/op",
            "extra": "9616 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge - ns/op",
            "value": 1220502,
            "unit": "ns/op",
            "extra": "9616 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge - B/op",
            "value": 550145,
            "unit": "B/op",
            "extra": "9616 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge - allocs/op",
            "value": 1952,
            "unit": "allocs/op",
            "extra": "9616 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration",
            "value": 2071556,
            "unit": "ns/op\t 1516056 B/op\t   20851 allocs/op",
            "extra": "5600 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration - ns/op",
            "value": 2071556,
            "unit": "ns/op",
            "extra": "5600 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration - B/op",
            "value": 1516056,
            "unit": "B/op",
            "extra": "5600 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration - allocs/op",
            "value": 20851,
            "unit": "allocs/op",
            "extra": "5600 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume",
            "value": 32139,
            "unit": "ns/op\t   23820 B/op\t     280 allocs/op",
            "extra": "391988 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume - ns/op",
            "value": 32139,
            "unit": "ns/op",
            "extra": "391988 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume - B/op",
            "value": 23820,
            "unit": "B/op",
            "extra": "391988 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume - allocs/op",
            "value": 280,
            "unit": "allocs/op",
            "extra": "391988 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "d3a86b2dff1342dd93d62b1b06073e313db3573d",
          "message": "chore(deps): bump golang.org/x/text from 0.27.0 to 0.29.0 (#442)\n\nBumps [golang.org/x/text](https://github.com/golang/text) from 0.27.0 to 0.29.0.\n- [Release notes](https://github.com/golang/text/releases)\n- [Commits](https://github.com/golang/text/compare/v0.27.0...v0.29.0)\n\n---\nupdated-dependencies:\n- dependency-name: golang.org/x/text\n  dependency-version: 0.29.0\n  dependency-type: direct:production\n  update-type: version-update:semver-minor\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2025-09-17T10:12:04+02:00",
          "tree_id": "39516544dbc0581250ce96954117a6b14fdcba3f",
          "url": "https://github.com/CGI-FR/PIMO/commit/d3a86b2dff1342dd93d62b1b06073e313db3573d"
        },
        "date": 1758097388150,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkPimoRun",
            "value": 24680,
            "unit": "ns/op\t   16952 B/op\t     154 allocs/op",
            "extra": "484381 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRun - ns/op",
            "value": 24680,
            "unit": "ns/op",
            "extra": "484381 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRun - B/op",
            "value": 16952,
            "unit": "B/op",
            "extra": "484381 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRun - allocs/op",
            "value": 154,
            "unit": "allocs/op",
            "extra": "484381 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge",
            "value": 1215312,
            "unit": "ns/op\t  551855 B/op\t    1953 allocs/op",
            "extra": "9699 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge - ns/op",
            "value": 1215312,
            "unit": "ns/op",
            "extra": "9699 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge - B/op",
            "value": 551855,
            "unit": "B/op",
            "extra": "9699 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge - allocs/op",
            "value": 1953,
            "unit": "allocs/op",
            "extra": "9699 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration",
            "value": 2068344,
            "unit": "ns/op\t 1515656 B/op\t   20851 allocs/op",
            "extra": "5667 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration - ns/op",
            "value": 2068344,
            "unit": "ns/op",
            "extra": "5667 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration - B/op",
            "value": 1515656,
            "unit": "B/op",
            "extra": "5667 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration - allocs/op",
            "value": 20851,
            "unit": "allocs/op",
            "extra": "5667 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume",
            "value": 32922,
            "unit": "ns/op\t   23789 B/op\t     280 allocs/op",
            "extra": "396782 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume - ns/op",
            "value": 32922,
            "unit": "ns/op",
            "extra": "396782 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume - B/op",
            "value": 23789,
            "unit": "B/op",
            "extra": "396782 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume - allocs/op",
            "value": 280,
            "unit": "allocs/op",
            "extra": "396782 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "fb2f299a7d1ba126f3dae349291dffeb666f78d7",
          "message": "chore(deps): bump golang.org/x/crypto from 0.40.0 to 0.42.0 (#443)\n\nBumps [golang.org/x/crypto](https://github.com/golang/crypto) from 0.40.0 to 0.42.0.\n- [Commits](https://github.com/golang/crypto/compare/v0.40.0...v0.42.0)\n\n---\nupdated-dependencies:\n- dependency-name: golang.org/x/crypto\n  dependency-version: 0.42.0\n  dependency-type: direct:production\n  update-type: version-update:semver-minor\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2025-09-17T11:01:40+02:00",
          "tree_id": "4f11cb6ba2d640610359e6755218c0ee36b99f39",
          "url": "https://github.com/CGI-FR/PIMO/commit/fb2f299a7d1ba126f3dae349291dffeb666f78d7"
        },
        "date": 1758100396537,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkPimoRun",
            "value": 26078,
            "unit": "ns/op\t   16975 B/op\t     154 allocs/op",
            "extra": "460881 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRun - ns/op",
            "value": 26078,
            "unit": "ns/op",
            "extra": "460881 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRun - B/op",
            "value": 16975,
            "unit": "B/op",
            "extra": "460881 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRun - allocs/op",
            "value": 154,
            "unit": "allocs/op",
            "extra": "460881 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge",
            "value": 1237362,
            "unit": "ns/op\t  549420 B/op\t    1952 allocs/op",
            "extra": "9276 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge - ns/op",
            "value": 1237362,
            "unit": "ns/op",
            "extra": "9276 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge - B/op",
            "value": 549420,
            "unit": "B/op",
            "extra": "9276 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge - allocs/op",
            "value": 1952,
            "unit": "allocs/op",
            "extra": "9276 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration",
            "value": 2088125,
            "unit": "ns/op\t 1514682 B/op\t   20850 allocs/op",
            "extra": "5598 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration - ns/op",
            "value": 2088125,
            "unit": "ns/op",
            "extra": "5598 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration - B/op",
            "value": 1514682,
            "unit": "B/op",
            "extra": "5598 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration - allocs/op",
            "value": 20850,
            "unit": "allocs/op",
            "extra": "5598 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume",
            "value": 32817,
            "unit": "ns/op\t   23811 B/op\t     280 allocs/op",
            "extra": "393392 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume - ns/op",
            "value": 32817,
            "unit": "ns/op",
            "extra": "393392 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume - B/op",
            "value": 23811,
            "unit": "B/op",
            "extra": "393392 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume - allocs/op",
            "value": 280,
            "unit": "allocs/op",
            "extra": "393392 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "cdfcccfab262cf8c71b83943e6ce73bddb417c8c",
          "message": "chore(deps): bump github.com/stretchr/testify from 1.10.0 to 1.11.1 (#439)\n\nBumps [github.com/stretchr/testify](https://github.com/stretchr/testify) from 1.10.0 to 1.11.1.\n- [Release notes](https://github.com/stretchr/testify/releases)\n- [Commits](https://github.com/stretchr/testify/compare/v1.10.0...v1.11.1)\n\n---\nupdated-dependencies:\n- dependency-name: github.com/stretchr/testify\n  dependency-version: 1.11.1\n  dependency-type: direct:production\n  update-type: version-update:semver-minor\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2025-09-17T11:28:08+02:00",
          "tree_id": "337064b494d7930cf5a9f331c452fa7c7136451e",
          "url": "https://github.com/CGI-FR/PIMO/commit/cdfcccfab262cf8c71b83943e6ce73bddb417c8c"
        },
        "date": 1758101987385,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkPimoRun",
            "value": 26260,
            "unit": "ns/op\t   16966 B/op\t     154 allocs/op",
            "extra": "458265 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRun - ns/op",
            "value": 26260,
            "unit": "ns/op",
            "extra": "458265 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRun - B/op",
            "value": 16966,
            "unit": "B/op",
            "extra": "458265 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRun - allocs/op",
            "value": 154,
            "unit": "allocs/op",
            "extra": "458265 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge",
            "value": 1309403,
            "unit": "ns/op\t  553705 B/op\t    1953 allocs/op",
            "extra": "8852 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge - ns/op",
            "value": 1309403,
            "unit": "ns/op",
            "extra": "8852 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge - B/op",
            "value": 553705,
            "unit": "B/op",
            "extra": "8852 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge - allocs/op",
            "value": 1953,
            "unit": "allocs/op",
            "extra": "8852 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration",
            "value": 2158023,
            "unit": "ns/op\t 1513476 B/op\t   20850 allocs/op",
            "extra": "5359 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration - ns/op",
            "value": 2158023,
            "unit": "ns/op",
            "extra": "5359 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration - B/op",
            "value": 1513476,
            "unit": "B/op",
            "extra": "5359 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration - allocs/op",
            "value": 20850,
            "unit": "allocs/op",
            "extra": "5359 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume",
            "value": 33576,
            "unit": "ns/op\t   23864 B/op\t     280 allocs/op",
            "extra": "385261 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume - ns/op",
            "value": 33576,
            "unit": "ns/op",
            "extra": "385261 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume - B/op",
            "value": 23864,
            "unit": "B/op",
            "extra": "385261 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume - allocs/op",
            "value": 280,
            "unit": "allocs/op",
            "extra": "385261 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "eldragon4499@gmail.com",
            "name": "LeoVrrn",
            "username": "LeoVrrn"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "c18abb2275c6fd0bf1d0de173258f6b23e4ce67f",
          "message": "adding spanish names to pimo (#454)\n\n* feat: implement PIMO masking framework with comprehensive data processing packages and test suites\n\n* spanish surnames added to pimo\n\n* doc edit changelog",
          "timestamp": "2026-06-25T11:32:50+02:00",
          "tree_id": "96cab5f11592577f308c938a3cfa247914927923",
          "url": "https://github.com/CGI-FR/PIMO/commit/c18abb2275c6fd0bf1d0de173258f6b23e4ce67f"
        },
        "date": 1782380615950,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkPimoRun (github.com/cgi-fr/pimo/internal/app/pimo)",
            "value": 23933,
            "unit": "ns/op\t   16937 B/op\t     154 allocs/op",
            "extra": "480580 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRun (github.com/cgi-fr/pimo/internal/app/pimo) - ns/op",
            "value": 23933,
            "unit": "ns/op",
            "extra": "480580 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRun (github.com/cgi-fr/pimo/internal/app/pimo) - B/op",
            "value": 16937,
            "unit": "B/op",
            "extra": "480580 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRun (github.com/cgi-fr/pimo/internal/app/pimo) - allocs/op",
            "value": 154,
            "unit": "allocs/op",
            "extra": "480580 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge (github.com/cgi-fr/pimo/internal/app/pimo)",
            "value": 1289271,
            "unit": "ns/op\t  548159 B/op\t    1951 allocs/op",
            "extra": "9195 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge (github.com/cgi-fr/pimo/internal/app/pimo) - ns/op",
            "value": 1289271,
            "unit": "ns/op",
            "extra": "9195 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge (github.com/cgi-fr/pimo/internal/app/pimo) - B/op",
            "value": 548159,
            "unit": "B/op",
            "extra": "9195 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge (github.com/cgi-fr/pimo/internal/app/pimo) - allocs/op",
            "value": 1951,
            "unit": "allocs/op",
            "extra": "9195 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration (github.com/cgi-fr/pimo/internal/app/pimo)",
            "value": 1974855,
            "unit": "ns/op\t 1513224 B/op\t   20850 allocs/op",
            "extra": "5811 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration (github.com/cgi-fr/pimo/internal/app/pimo) - ns/op",
            "value": 1974855,
            "unit": "ns/op",
            "extra": "5811 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration (github.com/cgi-fr/pimo/internal/app/pimo) - B/op",
            "value": 1513224,
            "unit": "B/op",
            "extra": "5811 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration (github.com/cgi-fr/pimo/internal/app/pimo) - allocs/op",
            "value": 20850,
            "unit": "allocs/op",
            "extra": "5811 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume (github.com/cgi-fr/pimo/pkg/findincsv)",
            "value": 29403,
            "unit": "ns/op\t   23969 B/op\t     280 allocs/op",
            "extra": "415879 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume (github.com/cgi-fr/pimo/pkg/findincsv) - ns/op",
            "value": 29403,
            "unit": "ns/op",
            "extra": "415879 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume (github.com/cgi-fr/pimo/pkg/findincsv) - B/op",
            "value": 23969,
            "unit": "B/op",
            "extra": "415879 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume (github.com/cgi-fr/pimo/pkg/findincsv) - allocs/op",
            "value": 280,
            "unit": "allocs/op",
            "extra": "415879 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "spikyfire44@gmail.com",
            "name": "spikyfire44-code",
            "username": "spikyfire44-code"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "a421279087c5f9a3928d41187d1f6baf6c1c4d24",
          "message": "feat: add German names and surnames to maskingdata (#455)\n\n* feat: add German names and surnames to maskingdata\n\n* doc: Add German names to the README and update URI test cases\n\n* feat: Add German names to the masking data\n\n* feat: add German names to nameGEM.go\n\n* feat-add-german-names\n\n* feat-add-german-names\n\n* fix: remove the duplicate names in german name and surname list\n\n* fix:delete restore_some.py and trim_prompt.py, add German names to nameGEM.go",
          "timestamp": "2026-06-26T10:04:53+02:00",
          "tree_id": "f96997f182fe24ba4b4725e976cdc91855f5d6d3",
          "url": "https://github.com/CGI-FR/PIMO/commit/a421279087c5f9a3928d41187d1f6baf6c1c4d24"
        },
        "date": 1782461784821,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkPimoRun (github.com/cgi-fr/pimo/internal/app/pimo)",
            "value": 24910,
            "unit": "ns/op\t   16963 B/op\t     154 allocs/op",
            "extra": "494305 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRun (github.com/cgi-fr/pimo/internal/app/pimo) - ns/op",
            "value": 24910,
            "unit": "ns/op",
            "extra": "494305 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRun (github.com/cgi-fr/pimo/internal/app/pimo) - B/op",
            "value": 16963,
            "unit": "B/op",
            "extra": "494305 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRun (github.com/cgi-fr/pimo/internal/app/pimo) - allocs/op",
            "value": 154,
            "unit": "allocs/op",
            "extra": "494305 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge (github.com/cgi-fr/pimo/internal/app/pimo)",
            "value": 1213130,
            "unit": "ns/op\t  563722 B/op\t    1956 allocs/op",
            "extra": "9643 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge (github.com/cgi-fr/pimo/internal/app/pimo) - ns/op",
            "value": 1213130,
            "unit": "ns/op",
            "extra": "9643 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge (github.com/cgi-fr/pimo/internal/app/pimo) - B/op",
            "value": 563722,
            "unit": "B/op",
            "extra": "9643 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge (github.com/cgi-fr/pimo/internal/app/pimo) - allocs/op",
            "value": 1956,
            "unit": "allocs/op",
            "extra": "9643 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration (github.com/cgi-fr/pimo/internal/app/pimo)",
            "value": 2112962,
            "unit": "ns/op\t 1513360 B/op\t   20850 allocs/op",
            "extra": "5588 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration (github.com/cgi-fr/pimo/internal/app/pimo) - ns/op",
            "value": 2112962,
            "unit": "ns/op",
            "extra": "5588 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration (github.com/cgi-fr/pimo/internal/app/pimo) - B/op",
            "value": 1513360,
            "unit": "B/op",
            "extra": "5588 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration (github.com/cgi-fr/pimo/internal/app/pimo) - allocs/op",
            "value": 20850,
            "unit": "allocs/op",
            "extra": "5588 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume (github.com/cgi-fr/pimo/pkg/findincsv)",
            "value": 35420,
            "unit": "ns/op\t   23957 B/op\t     280 allocs/op",
            "extra": "371929 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume (github.com/cgi-fr/pimo/pkg/findincsv) - ns/op",
            "value": 35420,
            "unit": "ns/op",
            "extra": "371929 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume (github.com/cgi-fr/pimo/pkg/findincsv) - B/op",
            "value": 23957,
            "unit": "B/op",
            "extra": "371929 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume (github.com/cgi-fr/pimo/pkg/findincsv) - allocs/op",
            "value": 280,
            "unit": "allocs/op",
            "extra": "371929 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "youen.peron@gmail.com",
            "name": "Youen Péron",
            "username": "youen"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "4a0167796c22fa1b7267f8a8c649d8adac634114",
          "message": "docs: update changelog (#456)",
          "timestamp": "2026-06-26T10:26:23+02:00",
          "tree_id": "a5b359a879fa28fc152a71e86fe3418789949bae",
          "url": "https://github.com/CGI-FR/PIMO/commit/4a0167796c22fa1b7267f8a8c649d8adac634114"
        },
        "date": 1782463058781,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkPimoRun (github.com/cgi-fr/pimo/internal/app/pimo)",
            "value": 24445,
            "unit": "ns/op\t   16963 B/op\t     154 allocs/op",
            "extra": "478897 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRun (github.com/cgi-fr/pimo/internal/app/pimo) - ns/op",
            "value": 24445,
            "unit": "ns/op",
            "extra": "478897 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRun (github.com/cgi-fr/pimo/internal/app/pimo) - B/op",
            "value": 16963,
            "unit": "B/op",
            "extra": "478897 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRun (github.com/cgi-fr/pimo/internal/app/pimo) - allocs/op",
            "value": 154,
            "unit": "allocs/op",
            "extra": "478897 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge (github.com/cgi-fr/pimo/internal/app/pimo)",
            "value": 1159694,
            "unit": "ns/op\t  560919 B/op\t    1955 allocs/op",
            "extra": "10000 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge (github.com/cgi-fr/pimo/internal/app/pimo) - ns/op",
            "value": 1159694,
            "unit": "ns/op",
            "extra": "10000 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge (github.com/cgi-fr/pimo/internal/app/pimo) - B/op",
            "value": 560919,
            "unit": "B/op",
            "extra": "10000 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge (github.com/cgi-fr/pimo/internal/app/pimo) - allocs/op",
            "value": 1955,
            "unit": "allocs/op",
            "extra": "10000 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration (github.com/cgi-fr/pimo/internal/app/pimo)",
            "value": 2071054,
            "unit": "ns/op\t 1512968 B/op\t   20849 allocs/op",
            "extra": "5696 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration (github.com/cgi-fr/pimo/internal/app/pimo) - ns/op",
            "value": 2071054,
            "unit": "ns/op",
            "extra": "5696 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration (github.com/cgi-fr/pimo/internal/app/pimo) - B/op",
            "value": 1512968,
            "unit": "B/op",
            "extra": "5696 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration (github.com/cgi-fr/pimo/internal/app/pimo) - allocs/op",
            "value": 20849,
            "unit": "allocs/op",
            "extra": "5696 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume (github.com/cgi-fr/pimo/pkg/findincsv)",
            "value": 34917,
            "unit": "ns/op\t   23798 B/op\t     280 allocs/op",
            "extra": "351135 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume (github.com/cgi-fr/pimo/pkg/findincsv) - ns/op",
            "value": 34917,
            "unit": "ns/op",
            "extra": "351135 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume (github.com/cgi-fr/pimo/pkg/findincsv) - B/op",
            "value": 23798,
            "unit": "B/op",
            "extra": "351135 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume (github.com/cgi-fr/pimo/pkg/findincsv) - allocs/op",
            "value": 280,
            "unit": "allocs/op",
            "extra": "351135 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "spikyfire44@gmail.com",
            "name": "spikyfire44-code",
            "username": "spikyfire44-code"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "1836e37e525e99ac4e0d59f3d19167938fb2246e",
          "message": "Fix add german names (#457)\n\n* feat: add German names and surnames to maskingdata\n\n* doc: Add German names to the README and update URI test cases\n\n* feat: Add German names to the masking data\n\n* feat: add German names to nameGEM.go\n\n* feat-add-german-names\n\n* feat-add-german-names\n\n* fix: remove the duplicate names in german name and surname list\n\n* fix:delete restore_some.py and trim_prompt.py, add German names to nameGEM.go\n\n* fix:changed the nameGEM.go file to include German names and removed unnecessary files restore_some.py and trim_prompt.py\n\n* fix:change the german names to be more accurate and change the titles\n\n* fix:uppercase german names in maskingdata.go\n\n* fix: add uppercase for title case for German names and add line to the end of the file to avoid issues with some editors\n\n---------\n\nCo-authored-by: Youen Péron <youen.peron@gmail.com>",
          "timestamp": "2026-06-26T17:22:56+02:00",
          "tree_id": "90c4d20dc8a24777130bb93ae5ced995fe952b88",
          "url": "https://github.com/CGI-FR/PIMO/commit/1836e37e525e99ac4e0d59f3d19167938fb2246e"
        },
        "date": 1782487997407,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkPimoRun (github.com/cgi-fr/pimo/internal/app/pimo)",
            "value": 24010,
            "unit": "ns/op\t   16952 B/op\t     154 allocs/op",
            "extra": "485776 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRun (github.com/cgi-fr/pimo/internal/app/pimo) - ns/op",
            "value": 24010,
            "unit": "ns/op",
            "extra": "485776 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRun (github.com/cgi-fr/pimo/internal/app/pimo) - B/op",
            "value": 16952,
            "unit": "B/op",
            "extra": "485776 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRun (github.com/cgi-fr/pimo/internal/app/pimo) - allocs/op",
            "value": 154,
            "unit": "allocs/op",
            "extra": "485776 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge (github.com/cgi-fr/pimo/internal/app/pimo)",
            "value": 1155186,
            "unit": "ns/op\t  563251 B/op\t    1956 allocs/op",
            "extra": "10000 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge (github.com/cgi-fr/pimo/internal/app/pimo) - ns/op",
            "value": 1155186,
            "unit": "ns/op",
            "extra": "10000 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge (github.com/cgi-fr/pimo/internal/app/pimo) - B/op",
            "value": 563251,
            "unit": "B/op",
            "extra": "10000 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge (github.com/cgi-fr/pimo/internal/app/pimo) - allocs/op",
            "value": 1956,
            "unit": "allocs/op",
            "extra": "10000 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration (github.com/cgi-fr/pimo/internal/app/pimo)",
            "value": 2016215,
            "unit": "ns/op\t 1513646 B/op\t   20850 allocs/op",
            "extra": "5809 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration (github.com/cgi-fr/pimo/internal/app/pimo) - ns/op",
            "value": 2016215,
            "unit": "ns/op",
            "extra": "5809 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration (github.com/cgi-fr/pimo/internal/app/pimo) - B/op",
            "value": 1513646,
            "unit": "B/op",
            "extra": "5809 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration (github.com/cgi-fr/pimo/internal/app/pimo) - allocs/op",
            "value": 20850,
            "unit": "allocs/op",
            "extra": "5809 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume (github.com/cgi-fr/pimo/pkg/findincsv)",
            "value": 32783,
            "unit": "ns/op\t   23785 B/op\t     280 allocs/op",
            "extra": "397400 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume (github.com/cgi-fr/pimo/pkg/findincsv) - ns/op",
            "value": 32783,
            "unit": "ns/op",
            "extra": "397400 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume (github.com/cgi-fr/pimo/pkg/findincsv) - B/op",
            "value": 23785,
            "unit": "B/op",
            "extra": "397400 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume (github.com/cgi-fr/pimo/pkg/findincsv) - allocs/op",
            "value": 280,
            "unit": "allocs/op",
            "extra": "397400 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "44274230+adrienaury@users.noreply.github.com",
            "name": "Adrien Aury",
            "username": "adrienaury"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "288c68e6fb58d03abbb33c5a287337e5e9e1d455",
          "message": "fix(hash): key deterministic masks with the effective seed (#459)\n\n* fix(hash): key deterministic masks with the effective seed\n\nUse HMAC-SHA256 for list, URI, CSV and template selections. Cover\nseed precedence and per-record consistency in the Venom suites.\n\nBREAKING CHANGE: historical hash mappings must be regenerated.\n\nCo-authored-by: Copilot <223556219+Copilot@users.noreply.github.com>\n\n* docs: document breaking hash change for 2.0.0\n\nExplain why seeded hash mappings are incompatible with previous\nreleases and how to keep dataset joins reproducible.\n\nCo-authored-by: Copilot <223556219+Copilot@users.noreply.github.com>\n\n* fix(hash): keep the 1.x mapping when no seed is configured\n\nWithout a seed (or with --seed 0), PIMO derives the random seed from\nthe clock, which made hash, hashInUri, hashInCSV and the MaskHash*\ntemplate functions non-deterministic between runs.\n\nTrack the configured seed separately (HashSeed) and propagate it to\nnested pipelines. When it is 0, the hash masks keep the unkeyed FNV-1a\nselection of PIMO 1.x, so outputs are unchanged and stable across runs.\nHMAC-SHA256 is only used when a seed or seed.field is configured.\n\nCo-authored-by: Copilot <223556219+Copilot@users.noreply.github.com>\n\n---------\n\nCo-authored-by: Copilot <223556219+Copilot@users.noreply.github.com>",
          "timestamp": "2026-12-14T12:45:26+01:00",
          "tree_id": "f82ed38e825b8e360a3d74d05740b1863828e527",
          "url": "https://github.com/CGI-FR/PIMO/commit/288c68e6fb58d03abbb33c5a287337e5e9e1d455"
        },
        "date": 1797249266204,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkPimoRun (github.com/cgi-fr/pimo/internal/app/pimo)",
            "value": 16543,
            "unit": "ns/op\t   17078 B/op\t     158 allocs/op",
            "extra": "735878 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRun (github.com/cgi-fr/pimo/internal/app/pimo) - ns/op",
            "value": 16543,
            "unit": "ns/op",
            "extra": "735878 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRun (github.com/cgi-fr/pimo/internal/app/pimo) - B/op",
            "value": 17078,
            "unit": "B/op",
            "extra": "735878 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRun (github.com/cgi-fr/pimo/internal/app/pimo) - allocs/op",
            "value": 158,
            "unit": "allocs/op",
            "extra": "735878 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge (github.com/cgi-fr/pimo/internal/app/pimo)",
            "value": 881695,
            "unit": "ns/op\t  549506 B/op\t    1954 allocs/op",
            "extra": "13508 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge (github.com/cgi-fr/pimo/internal/app/pimo) - ns/op",
            "value": 881695,
            "unit": "ns/op",
            "extra": "13508 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge (github.com/cgi-fr/pimo/internal/app/pimo) - B/op",
            "value": 549506,
            "unit": "B/op",
            "extra": "13508 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge (github.com/cgi-fr/pimo/internal/app/pimo) - allocs/op",
            "value": 1954,
            "unit": "allocs/op",
            "extra": "13508 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration (github.com/cgi-fr/pimo/internal/app/pimo)",
            "value": 1373079,
            "unit": "ns/op\t 1514650 B/op\t   20849 allocs/op",
            "extra": "8296 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration (github.com/cgi-fr/pimo/internal/app/pimo) - ns/op",
            "value": 1373079,
            "unit": "ns/op",
            "extra": "8296 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration (github.com/cgi-fr/pimo/internal/app/pimo) - B/op",
            "value": 1514650,
            "unit": "B/op",
            "extra": "8296 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration (github.com/cgi-fr/pimo/internal/app/pimo) - allocs/op",
            "value": 20849,
            "unit": "allocs/op",
            "extra": "8296 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume (github.com/cgi-fr/pimo/pkg/findincsv)",
            "value": 25459,
            "unit": "ns/op\t   23953 B/op\t     280 allocs/op",
            "extra": "526431 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume (github.com/cgi-fr/pimo/pkg/findincsv) - ns/op",
            "value": 25459,
            "unit": "ns/op",
            "extra": "526431 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume (github.com/cgi-fr/pimo/pkg/findincsv) - B/op",
            "value": 23953,
            "unit": "B/op",
            "extra": "526431 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume (github.com/cgi-fr/pimo/pkg/findincsv) - allocs/op",
            "value": 280,
            "unit": "allocs/op",
            "extra": "526431 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "d060f225529e6541bb6e646129c425ffdc516811",
          "message": "chore(deps): bump github.com/spf13/cast from 1.9.2 to 1.10.0 (#444)\n\nBumps [github.com/spf13/cast](https://github.com/spf13/cast) from 1.9.2 to 1.10.0.\n- [Release notes](https://github.com/spf13/cast/releases)\n- [Commits](https://github.com/spf13/cast/compare/v1.9.2...v1.10.0)\n\n---\nupdated-dependencies:\n- dependency-name: github.com/spf13/cast\n  dependency-version: 1.10.0\n  dependency-type: direct:production\n  update-type: version-update:semver-minor\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2026-12-14T13:10:04+01:00",
          "tree_id": "f92587380b1f133dda1edcd009d856929631d647",
          "url": "https://github.com/CGI-FR/PIMO/commit/d060f225529e6541bb6e646129c425ffdc516811"
        },
        "date": 1797250741848,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkPimoRun (github.com/cgi-fr/pimo/internal/app/pimo)",
            "value": 18300,
            "unit": "ns/op\t   16945 B/op\t     158 allocs/op",
            "extra": "640444 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRun (github.com/cgi-fr/pimo/internal/app/pimo) - ns/op",
            "value": 18300,
            "unit": "ns/op",
            "extra": "640444 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRun (github.com/cgi-fr/pimo/internal/app/pimo) - B/op",
            "value": 16945,
            "unit": "B/op",
            "extra": "640444 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRun (github.com/cgi-fr/pimo/internal/app/pimo) - allocs/op",
            "value": 158,
            "unit": "allocs/op",
            "extra": "640444 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge (github.com/cgi-fr/pimo/internal/app/pimo)",
            "value": 1007534,
            "unit": "ns/op\t  547026 B/op\t    1953 allocs/op",
            "extra": "10000 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge (github.com/cgi-fr/pimo/internal/app/pimo) - ns/op",
            "value": 1007534,
            "unit": "ns/op",
            "extra": "10000 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge (github.com/cgi-fr/pimo/internal/app/pimo) - B/op",
            "value": 547026,
            "unit": "B/op",
            "extra": "10000 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge (github.com/cgi-fr/pimo/internal/app/pimo) - allocs/op",
            "value": 1953,
            "unit": "allocs/op",
            "extra": "10000 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration (github.com/cgi-fr/pimo/internal/app/pimo)",
            "value": 1512551,
            "unit": "ns/op\t 1513101 B/op\t   20849 allocs/op",
            "extra": "7722 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration (github.com/cgi-fr/pimo/internal/app/pimo) - ns/op",
            "value": 1512551,
            "unit": "ns/op",
            "extra": "7722 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration (github.com/cgi-fr/pimo/internal/app/pimo) - B/op",
            "value": 1513101,
            "unit": "B/op",
            "extra": "7722 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration (github.com/cgi-fr/pimo/internal/app/pimo) - allocs/op",
            "value": 20849,
            "unit": "allocs/op",
            "extra": "7722 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume (github.com/cgi-fr/pimo/pkg/findincsv)",
            "value": 30609,
            "unit": "ns/op\t   23921 B/op\t     280 allocs/op",
            "extra": "423422 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume (github.com/cgi-fr/pimo/pkg/findincsv) - ns/op",
            "value": 30609,
            "unit": "ns/op",
            "extra": "423422 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume (github.com/cgi-fr/pimo/pkg/findincsv) - B/op",
            "value": 23921,
            "unit": "B/op",
            "extra": "423422 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume (github.com/cgi-fr/pimo/pkg/findincsv) - allocs/op",
            "value": 280,
            "unit": "allocs/op",
            "extra": "423422 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "5d02b24d2d77201ee56bd0f089b6d1b6a82916b5",
          "message": "chore(deps): bump github.com/goccy/go-yaml from 1.18.0 to 1.19.2 (#453)\n\nBumps [github.com/goccy/go-yaml](https://github.com/goccy/go-yaml) from 1.18.0 to 1.19.2.\n- [Release notes](https://github.com/goccy/go-yaml/releases)\n- [Changelog](https://github.com/goccy/go-yaml/blob/master/CHANGELOG.md)\n- [Commits](https://github.com/goccy/go-yaml/compare/v1.18.0...v1.19.2)\n\n---\nupdated-dependencies:\n- dependency-name: github.com/goccy/go-yaml\n  dependency-version: 1.19.0\n  dependency-type: direct:production\n  update-type: version-update:semver-minor\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2026-12-14T13:34:05+01:00",
          "tree_id": "d017d0b693ffccff5a1ef3a541a42db3fc340fe2",
          "url": "https://github.com/CGI-FR/PIMO/commit/5d02b24d2d77201ee56bd0f089b6d1b6a82916b5"
        },
        "date": 1797252184494,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkPimoRun (github.com/cgi-fr/pimo/internal/app/pimo)",
            "value": 18564,
            "unit": "ns/op\t   16950 B/op\t     158 allocs/op",
            "extra": "636300 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRun (github.com/cgi-fr/pimo/internal/app/pimo) - ns/op",
            "value": 18564,
            "unit": "ns/op",
            "extra": "636300 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRun (github.com/cgi-fr/pimo/internal/app/pimo) - B/op",
            "value": 16950,
            "unit": "B/op",
            "extra": "636300 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRun (github.com/cgi-fr/pimo/internal/app/pimo) - allocs/op",
            "value": 158,
            "unit": "allocs/op",
            "extra": "636300 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge (github.com/cgi-fr/pimo/internal/app/pimo)",
            "value": 1047492,
            "unit": "ns/op\t  547856 B/op\t    1954 allocs/op",
            "extra": "10000 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge (github.com/cgi-fr/pimo/internal/app/pimo) - ns/op",
            "value": 1047492,
            "unit": "ns/op",
            "extra": "10000 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge (github.com/cgi-fr/pimo/internal/app/pimo) - B/op",
            "value": 547856,
            "unit": "B/op",
            "extra": "10000 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge (github.com/cgi-fr/pimo/internal/app/pimo) - allocs/op",
            "value": 1954,
            "unit": "allocs/op",
            "extra": "10000 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration (github.com/cgi-fr/pimo/internal/app/pimo)",
            "value": 1540062,
            "unit": "ns/op\t 1512714 B/op\t   20849 allocs/op",
            "extra": "7563 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration (github.com/cgi-fr/pimo/internal/app/pimo) - ns/op",
            "value": 1540062,
            "unit": "ns/op",
            "extra": "7563 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration (github.com/cgi-fr/pimo/internal/app/pimo) - B/op",
            "value": 1512714,
            "unit": "B/op",
            "extra": "7563 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration (github.com/cgi-fr/pimo/internal/app/pimo) - allocs/op",
            "value": 20849,
            "unit": "allocs/op",
            "extra": "7563 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume (github.com/cgi-fr/pimo/pkg/findincsv)",
            "value": 32043,
            "unit": "ns/op\t   24001 B/op\t     280 allocs/op",
            "extra": "411042 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume (github.com/cgi-fr/pimo/pkg/findincsv) - ns/op",
            "value": 32043,
            "unit": "ns/op",
            "extra": "411042 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume (github.com/cgi-fr/pimo/pkg/findincsv) - B/op",
            "value": 24001,
            "unit": "B/op",
            "extra": "411042 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume (github.com/cgi-fr/pimo/pkg/findincsv) - allocs/op",
            "value": 280,
            "unit": "allocs/op",
            "extra": "411042 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "44274230+adrienaury@users.noreply.github.com",
            "name": "Adrien Aury",
            "username": "adrienaury"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "9b0061f6aa723da10c6b839558b1acc292c9b4d6",
          "message": "chore: upgrade go-devcontainer to v9.2 (#460)\n\nGo 1.24.1 -> 1.27.4 (the golang.org/x/* bumps now require Go 1.26),\ngolangci-lint 1.64.6 -> 2.15.0, venom 1.2.0 -> 1.3.0,\nneon 1.11.2 -> 1.19.0.\n\n- add a golangci-lint v2 configuration keeping the checks and the\n  default exclusions of v1 (goimports is now a formatter, so it moves\n  from the linters list of build.yml to the config, and gci no longer\n  needs to be disabled)\n- check the error of the range-over-func loops in sources_test.go (new\n  errcheck behavior)\n- mock.yml: set the curl User-Agent explicitly instead of depending on\n  the curl version shipped in the image\n- devcontainer.json: replace the golangci-lint v1 editor flags\n\nCo-authored-by: Copilot <223556219+Copilot@users.noreply.github.com>",
          "timestamp": "2026-12-14T15:03:12+01:00",
          "tree_id": "1da5fb003718d73cab1ee6eada7719d0678ee850",
          "url": "https://github.com/CGI-FR/PIMO/commit/9b0061f6aa723da10c6b839558b1acc292c9b4d6"
        },
        "date": 1797257534313,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkPimoRun (github.com/cgi-fr/pimo/internal/app/pimo)",
            "value": 18368,
            "unit": "ns/op\t   16997 B/op\t     154 allocs/op",
            "extra": "675614 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRun (github.com/cgi-fr/pimo/internal/app/pimo) - ns/op",
            "value": 18368,
            "unit": "ns/op",
            "extra": "675614 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRun (github.com/cgi-fr/pimo/internal/app/pimo) - B/op",
            "value": 16997,
            "unit": "B/op",
            "extra": "675614 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRun (github.com/cgi-fr/pimo/internal/app/pimo) - allocs/op",
            "value": 154,
            "unit": "allocs/op",
            "extra": "675614 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge (github.com/cgi-fr/pimo/internal/app/pimo)",
            "value": 1104317,
            "unit": "ns/op\t  556828 B/op\t    1946 allocs/op",
            "extra": "10000 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge (github.com/cgi-fr/pimo/internal/app/pimo) - ns/op",
            "value": 1104317,
            "unit": "ns/op",
            "extra": "10000 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge (github.com/cgi-fr/pimo/internal/app/pimo) - B/op",
            "value": 556828,
            "unit": "B/op",
            "extra": "10000 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge (github.com/cgi-fr/pimo/internal/app/pimo) - allocs/op",
            "value": 1946,
            "unit": "allocs/op",
            "extra": "10000 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration (github.com/cgi-fr/pimo/internal/app/pimo)",
            "value": 1444360,
            "unit": "ns/op\t 1518373 B/op\t   20793 allocs/op",
            "extra": "7968 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration (github.com/cgi-fr/pimo/internal/app/pimo) - ns/op",
            "value": 1444360,
            "unit": "ns/op",
            "extra": "7968 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration (github.com/cgi-fr/pimo/internal/app/pimo) - B/op",
            "value": 1518373,
            "unit": "B/op",
            "extra": "7968 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration (github.com/cgi-fr/pimo/internal/app/pimo) - allocs/op",
            "value": 20793,
            "unit": "allocs/op",
            "extra": "7968 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume (github.com/cgi-fr/pimo/pkg/findincsv)",
            "value": 26079,
            "unit": "ns/op\t   23988 B/op\t     280 allocs/op",
            "extra": "462932 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume (github.com/cgi-fr/pimo/pkg/findincsv) - ns/op",
            "value": 26079,
            "unit": "ns/op",
            "extra": "462932 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume (github.com/cgi-fr/pimo/pkg/findincsv) - B/op",
            "value": 23988,
            "unit": "B/op",
            "extra": "462932 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume (github.com/cgi-fr/pimo/pkg/findincsv) - allocs/op",
            "value": 280,
            "unit": "allocs/op",
            "extra": "462932 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "63f7c0cc17e6d599a49067ece36a924deb864a5f",
          "message": "chore(deps): bump golang.org/x/crypto from 0.42.0 to 0.61.0 (#452)\n\nBumps [golang.org/x/crypto](https://github.com/golang/crypto) from 0.42.0 to 0.61.0.\n- [Commits](https://github.com/golang/crypto/compare/v0.42.0...v0.61.0)\n\n---\nupdated-dependencies:\n- dependency-name: golang.org/x/crypto\n  dependency-version: 0.45.0\n  dependency-type: direct:production\n  update-type: version-update:semver-minor\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2026-12-14T15:15:18+01:00",
          "tree_id": "2ef74e3963230986560f5a86923ecb1e6ea77647",
          "url": "https://github.com/CGI-FR/PIMO/commit/63f7c0cc17e6d599a49067ece36a924deb864a5f"
        },
        "date": 1797258211513,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkPimoRun (github.com/cgi-fr/pimo/internal/app/pimo)",
            "value": 16154,
            "unit": "ns/op\t   17024 B/op\t     154 allocs/op",
            "extra": "762517 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRun (github.com/cgi-fr/pimo/internal/app/pimo) - ns/op",
            "value": 16154,
            "unit": "ns/op",
            "extra": "762517 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRun (github.com/cgi-fr/pimo/internal/app/pimo) - B/op",
            "value": 17024,
            "unit": "B/op",
            "extra": "762517 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRun (github.com/cgi-fr/pimo/internal/app/pimo) - allocs/op",
            "value": 154,
            "unit": "allocs/op",
            "extra": "762517 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge (github.com/cgi-fr/pimo/internal/app/pimo)",
            "value": 935559,
            "unit": "ns/op\t  562932 B/op\t    1948 allocs/op",
            "extra": "12667 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge (github.com/cgi-fr/pimo/internal/app/pimo) - ns/op",
            "value": 935559,
            "unit": "ns/op",
            "extra": "12667 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge (github.com/cgi-fr/pimo/internal/app/pimo) - B/op",
            "value": 562932,
            "unit": "B/op",
            "extra": "12667 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge (github.com/cgi-fr/pimo/internal/app/pimo) - allocs/op",
            "value": 1948,
            "unit": "allocs/op",
            "extra": "12667 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration (github.com/cgi-fr/pimo/internal/app/pimo)",
            "value": 1412194,
            "unit": "ns/op\t 1519958 B/op\t   20793 allocs/op",
            "extra": "8437 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration (github.com/cgi-fr/pimo/internal/app/pimo) - ns/op",
            "value": 1412194,
            "unit": "ns/op",
            "extra": "8437 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration (github.com/cgi-fr/pimo/internal/app/pimo) - B/op",
            "value": 1519958,
            "unit": "B/op",
            "extra": "8437 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration (github.com/cgi-fr/pimo/internal/app/pimo) - allocs/op",
            "value": 20793,
            "unit": "allocs/op",
            "extra": "8437 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume (github.com/cgi-fr/pimo/pkg/findincsv)",
            "value": 22548,
            "unit": "ns/op\t   23879 B/op\t     280 allocs/op",
            "extra": "560108 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume (github.com/cgi-fr/pimo/pkg/findincsv) - ns/op",
            "value": 22548,
            "unit": "ns/op",
            "extra": "560108 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume (github.com/cgi-fr/pimo/pkg/findincsv) - B/op",
            "value": 23879,
            "unit": "B/op",
            "extra": "560108 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume (github.com/cgi-fr/pimo/pkg/findincsv) - allocs/op",
            "value": 280,
            "unit": "allocs/op",
            "extra": "560108 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "4e786f51f2dfec97c7d4fc7c5c99a7d6fdb4cd8b",
          "message": "chore(deps): bump github.com/spf13/cobra from 1.10.1 to 1.10.2 (#462)\n\nBumps [github.com/spf13/cobra](https://github.com/spf13/cobra) from 1.10.1 to 1.10.2.\n- [Release notes](https://github.com/spf13/cobra/releases)\n- [Commits](https://github.com/spf13/cobra/compare/v1.10.1...v1.10.2)\n\n---\nupdated-dependencies:\n- dependency-name: github.com/spf13/cobra\n  dependency-version: 1.10.2\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2026-12-17T09:43:13+01:00",
          "tree_id": "7eaab283eb180f7998839e3a509fb6f15c701bde",
          "url": "https://github.com/CGI-FR/PIMO/commit/4e786f51f2dfec97c7d4fc7c5c99a7d6fdb4cd8b"
        },
        "date": 1797497525259,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkPimoRun (github.com/cgi-fr/pimo/internal/app/pimo)",
            "value": 15480,
            "unit": "ns/op\t   17000 B/op\t     154 allocs/op",
            "extra": "761580 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRun (github.com/cgi-fr/pimo/internal/app/pimo) - ns/op",
            "value": 15480,
            "unit": "ns/op",
            "extra": "761580 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRun (github.com/cgi-fr/pimo/internal/app/pimo) - B/op",
            "value": 17000,
            "unit": "B/op",
            "extra": "761580 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRun (github.com/cgi-fr/pimo/internal/app/pimo) - allocs/op",
            "value": 154,
            "unit": "allocs/op",
            "extra": "761580 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge (github.com/cgi-fr/pimo/internal/app/pimo)",
            "value": 938231,
            "unit": "ns/op\t  568445 B/op\t    1950 allocs/op",
            "extra": "12716 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge (github.com/cgi-fr/pimo/internal/app/pimo) - ns/op",
            "value": 938231,
            "unit": "ns/op",
            "extra": "12716 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge (github.com/cgi-fr/pimo/internal/app/pimo) - B/op",
            "value": 568445,
            "unit": "B/op",
            "extra": "12716 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge (github.com/cgi-fr/pimo/internal/app/pimo) - allocs/op",
            "value": 1950,
            "unit": "allocs/op",
            "extra": "12716 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration (github.com/cgi-fr/pimo/internal/app/pimo)",
            "value": 1359656,
            "unit": "ns/op\t 1518782 B/op\t   20793 allocs/op",
            "extra": "8683 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration (github.com/cgi-fr/pimo/internal/app/pimo) - ns/op",
            "value": 1359656,
            "unit": "ns/op",
            "extra": "8683 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration (github.com/cgi-fr/pimo/internal/app/pimo) - B/op",
            "value": 1518782,
            "unit": "B/op",
            "extra": "8683 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration (github.com/cgi-fr/pimo/internal/app/pimo) - allocs/op",
            "value": 20793,
            "unit": "allocs/op",
            "extra": "8683 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume (github.com/cgi-fr/pimo/pkg/findincsv)",
            "value": 22097,
            "unit": "ns/op\t   23927 B/op\t     280 allocs/op",
            "extra": "596406 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume (github.com/cgi-fr/pimo/pkg/findincsv) - ns/op",
            "value": 22097,
            "unit": "ns/op",
            "extra": "596406 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume (github.com/cgi-fr/pimo/pkg/findincsv) - B/op",
            "value": 23927,
            "unit": "B/op",
            "extra": "596406 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume (github.com/cgi-fr/pimo/pkg/findincsv) - allocs/op",
            "value": 280,
            "unit": "allocs/op",
            "extra": "596406 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "bb080706487bea4de4b301211e47f38cc1ab9463",
          "message": "chore(deps): bump github.com/labstack/echo/v4 from 4.13.4 to 4.16.6 (#461)\n\n* chore(deps): bump github.com/labstack/echo/v4 from 4.13.4 to 4.16.6\n\nBumps [github.com/labstack/echo/v4](https://github.com/labstack/echo) from 4.13.4 to 4.16.6.\n- [Release notes](https://github.com/labstack/echo/releases)\n- [Changelog](https://github.com/labstack/echo/blob/v4.16.6/CHANGELOG.md)\n- [Commits](https://github.com/labstack/echo/compare/v4.13.4...v4.16.6)\n\n---\nupdated-dependencies:\n- dependency-name: github.com/labstack/echo/v4\n  dependency-version: 4.16.6\n  dependency-type: direct:production\n  update-type: version-update:semver-minor\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\n\n* fix(play): replace deprecated echo logger middleware\n\necho 4.16 deprecates middleware.LoggerWithConfig, which makes the\nstaticcheck SA1019 check of the lint step fail.\n\nSwitch to middleware.RequestLoggerWithConfig, available since echo\n4.9, and keep the same access log format and destination. The ANSI\ncolour of the status code, which the old logger applied on a\nterminal, is not reproduced.\n\nAdd a test of the access log written by pimo play.\n\nCo-authored-by: Copilot <223556219+Copilot@users.noreply.github.com>\n\n---------\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>\nCo-authored-by: aurya <adrien.aury@cgi.com>\nCo-authored-by: Copilot <223556219+Copilot@users.noreply.github.com>",
          "timestamp": "2026-12-17T09:59:34+01:00",
          "tree_id": "e2fdf6d837bddb4880ba9910a49283a7b7f2358d",
          "url": "https://github.com/CGI-FR/PIMO/commit/bb080706487bea4de4b301211e47f38cc1ab9463"
        },
        "date": 1797498459586,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkPimoRun (github.com/cgi-fr/pimo/internal/app/pimo)",
            "value": 15858,
            "unit": "ns/op\t   17001 B/op\t     154 allocs/op",
            "extra": "770706 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRun (github.com/cgi-fr/pimo/internal/app/pimo) - ns/op",
            "value": 15858,
            "unit": "ns/op",
            "extra": "770706 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRun (github.com/cgi-fr/pimo/internal/app/pimo) - B/op",
            "value": 17001,
            "unit": "B/op",
            "extra": "770706 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRun (github.com/cgi-fr/pimo/internal/app/pimo) - allocs/op",
            "value": 154,
            "unit": "allocs/op",
            "extra": "770706 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge (github.com/cgi-fr/pimo/internal/app/pimo)",
            "value": 936538,
            "unit": "ns/op\t  563493 B/op\t    1948 allocs/op",
            "extra": "12812 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge (github.com/cgi-fr/pimo/internal/app/pimo) - ns/op",
            "value": 936538,
            "unit": "ns/op",
            "extra": "12812 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge (github.com/cgi-fr/pimo/internal/app/pimo) - B/op",
            "value": 563493,
            "unit": "B/op",
            "extra": "12812 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge (github.com/cgi-fr/pimo/internal/app/pimo) - allocs/op",
            "value": 1948,
            "unit": "allocs/op",
            "extra": "12812 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration (github.com/cgi-fr/pimo/internal/app/pimo)",
            "value": 1396044,
            "unit": "ns/op\t 1519393 B/op\t   20793 allocs/op",
            "extra": "8394 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration (github.com/cgi-fr/pimo/internal/app/pimo) - ns/op",
            "value": 1396044,
            "unit": "ns/op",
            "extra": "8394 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration (github.com/cgi-fr/pimo/internal/app/pimo) - B/op",
            "value": 1519393,
            "unit": "B/op",
            "extra": "8394 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration (github.com/cgi-fr/pimo/internal/app/pimo) - allocs/op",
            "value": 20793,
            "unit": "allocs/op",
            "extra": "8394 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume (github.com/cgi-fr/pimo/pkg/findincsv)",
            "value": 22521,
            "unit": "ns/op\t   23848 B/op\t     280 allocs/op",
            "extra": "566433 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume (github.com/cgi-fr/pimo/pkg/findincsv) - ns/op",
            "value": 22521,
            "unit": "ns/op",
            "extra": "566433 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume (github.com/cgi-fr/pimo/pkg/findincsv) - B/op",
            "value": 23848,
            "unit": "B/op",
            "extra": "566433 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume (github.com/cgi-fr/pimo/pkg/findincsv) - allocs/op",
            "value": 280,
            "unit": "allocs/op",
            "extra": "566433 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "44274230+adrienaury@users.noreply.github.com",
            "name": "Adrien Aury",
            "username": "adrienaury"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "ee5cd1645603cdeae53dc2d07f90a07ba5a6957b",
          "message": "fix(deps): bump Go modules with known vulnerabilities (#463)\n\nResolve the open Dependabot alerts of the Go ecosystem by bumping the\nindirect modules pulled in by the parquet support (apache/arrow) and\nby the JSON schema support:\n\n- google.golang.org/grpc 1.56.3 -> 1.83.2\n- github.com/klauspost/compress 1.17.9 -> 1.20.2\n- github.com/apache/thrift 0.16.0 -> 0.24.0\n- github.com/buger/jsonparser 1.1.1 -> 1.1.2\n- github.com/andybalholm/brotli 1.1.0 -> 1.2.7 (reachable from the\n  parquet reader, GO-2026-6888, no Dependabot alert)\n\ngrpc is bumped to 1.83.2 rather than 1.83.1 because the Go\nvulnerability database still lists GHSA-2v4p-qf9q-27wj (one of the\nalerts) as affecting 1.83.1.\n\ngoogle.golang.org/protobuf is raised to 1.36.11 as required by grpc,\nand github.com/golang/protobuf is no longer needed in go.mod.\n\nCo-authored-by: Copilot <223556219+Copilot@users.noreply.github.com>",
          "timestamp": "2026-12-17T10:55:08+01:00",
          "tree_id": "03ff5b8b286bf9d55ee6b1becb34ee795973292f",
          "url": "https://github.com/CGI-FR/PIMO/commit/ee5cd1645603cdeae53dc2d07f90a07ba5a6957b"
        },
        "date": 1797501968961,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkPimoRun (github.com/cgi-fr/pimo/internal/app/pimo)",
            "value": 24836,
            "unit": "ns/op\t   16982 B/op\t     154 allocs/op",
            "extra": "474232 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRun (github.com/cgi-fr/pimo/internal/app/pimo) - ns/op",
            "value": 24836,
            "unit": "ns/op",
            "extra": "474232 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRun (github.com/cgi-fr/pimo/internal/app/pimo) - B/op",
            "value": 16982,
            "unit": "B/op",
            "extra": "474232 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRun (github.com/cgi-fr/pimo/internal/app/pimo) - allocs/op",
            "value": 154,
            "unit": "allocs/op",
            "extra": "474232 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge (github.com/cgi-fr/pimo/internal/app/pimo)",
            "value": 1326700,
            "unit": "ns/op\t  557839 B/op\t    1946 allocs/op",
            "extra": "8868 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge (github.com/cgi-fr/pimo/internal/app/pimo) - ns/op",
            "value": 1326700,
            "unit": "ns/op",
            "extra": "8868 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge (github.com/cgi-fr/pimo/internal/app/pimo) - B/op",
            "value": 557839,
            "unit": "B/op",
            "extra": "8868 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge (github.com/cgi-fr/pimo/internal/app/pimo) - allocs/op",
            "value": 1946,
            "unit": "allocs/op",
            "extra": "8868 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration (github.com/cgi-fr/pimo/internal/app/pimo)",
            "value": 2054454,
            "unit": "ns/op\t 1519661 B/op\t   20794 allocs/op",
            "extra": "5718 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration (github.com/cgi-fr/pimo/internal/app/pimo) - ns/op",
            "value": 2054454,
            "unit": "ns/op",
            "extra": "5718 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration (github.com/cgi-fr/pimo/internal/app/pimo) - B/op",
            "value": 1519661,
            "unit": "B/op",
            "extra": "5718 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration (github.com/cgi-fr/pimo/internal/app/pimo) - allocs/op",
            "value": 20794,
            "unit": "allocs/op",
            "extra": "5718 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume (github.com/cgi-fr/pimo/pkg/findincsv)",
            "value": 33947,
            "unit": "ns/op\t   24012 B/op\t     280 allocs/op",
            "extra": "364480 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume (github.com/cgi-fr/pimo/pkg/findincsv) - ns/op",
            "value": 33947,
            "unit": "ns/op",
            "extra": "364480 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume (github.com/cgi-fr/pimo/pkg/findincsv) - B/op",
            "value": 24012,
            "unit": "B/op",
            "extra": "364480 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume (github.com/cgi-fr/pimo/pkg/findincsv) - allocs/op",
            "value": 280,
            "unit": "allocs/op",
            "extra": "364480 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "44274230+adrienaury@users.noreply.github.com",
            "name": "Adrien Aury",
            "username": "adrienaury"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "7f4474194796162e7960b861cfabdc9f10f1cde2",
          "message": "fix(deps): update PIMO Play Elm installers and cross-spawn (#472)\n\nUse platform binaries while keeping Elm 0.19.1. node-elm-compiler\n5.0.6 pins cross-spawn 6.0.5, so scope the Yarn resolution for\n6.0.10 to this parent. Remove it once the parent resolves a patched\nversion without the override. Regenerate the lockfile and repeat\nfrozen builds on Linux and Windows before dropping the resolution.\n\nRefs #468\n\nCo-authored-by: Copilot <223556219+Copilot@users.noreply.github.com>",
          "timestamp": "2026-12-17T18:58:55+01:00",
          "tree_id": "43cec21be63a57af6740d75fb89d1f183de45ddd",
          "url": "https://github.com/CGI-FR/PIMO/commit/7f4474194796162e7960b861cfabdc9f10f1cde2"
        },
        "date": 1797531019328,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkPimoRun (github.com/cgi-fr/pimo/internal/app/pimo)",
            "value": 24948,
            "unit": "ns/op\t   16994 B/op\t     154 allocs/op",
            "extra": "466266 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRun (github.com/cgi-fr/pimo/internal/app/pimo) - ns/op",
            "value": 24948,
            "unit": "ns/op",
            "extra": "466266 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRun (github.com/cgi-fr/pimo/internal/app/pimo) - B/op",
            "value": 16994,
            "unit": "B/op",
            "extra": "466266 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRun (github.com/cgi-fr/pimo/internal/app/pimo) - allocs/op",
            "value": 154,
            "unit": "allocs/op",
            "extra": "466266 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge (github.com/cgi-fr/pimo/internal/app/pimo)",
            "value": 1362946,
            "unit": "ns/op\t  557265 B/op\t    1945 allocs/op",
            "extra": "8654 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge (github.com/cgi-fr/pimo/internal/app/pimo) - ns/op",
            "value": 1362946,
            "unit": "ns/op",
            "extra": "8654 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge (github.com/cgi-fr/pimo/internal/app/pimo) - B/op",
            "value": 557265,
            "unit": "B/op",
            "extra": "8654 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge (github.com/cgi-fr/pimo/internal/app/pimo) - allocs/op",
            "value": 1945,
            "unit": "allocs/op",
            "extra": "8654 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration (github.com/cgi-fr/pimo/internal/app/pimo)",
            "value": 2126274,
            "unit": "ns/op\t 1519281 B/op\t   20794 allocs/op",
            "extra": "5677 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration (github.com/cgi-fr/pimo/internal/app/pimo) - ns/op",
            "value": 2126274,
            "unit": "ns/op",
            "extra": "5677 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration (github.com/cgi-fr/pimo/internal/app/pimo) - B/op",
            "value": 1519281,
            "unit": "B/op",
            "extra": "5677 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration (github.com/cgi-fr/pimo/internal/app/pimo) - allocs/op",
            "value": 20794,
            "unit": "allocs/op",
            "extra": "5677 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume (github.com/cgi-fr/pimo/pkg/findincsv)",
            "value": 35287,
            "unit": "ns/op\t   23794 B/op\t     280 allocs/op",
            "extra": "351715 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume (github.com/cgi-fr/pimo/pkg/findincsv) - ns/op",
            "value": 35287,
            "unit": "ns/op",
            "extra": "351715 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume (github.com/cgi-fr/pimo/pkg/findincsv) - B/op",
            "value": 23794,
            "unit": "B/op",
            "extra": "351715 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume (github.com/cgi-fr/pimo/pkg/findincsv) - allocs/op",
            "value": 280,
            "unit": "allocs/op",
            "extra": "351715 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "44274230+adrienaury@users.noreply.github.com",
            "name": "Adrien Aury",
            "username": "adrienaury"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "f5bc76e958b9d4b5036b6850c81fc526704a0f0c",
          "message": "fix(deps): update PIMO Play browser dependencies (#467) (#473)\n\n* fix(deps): update PIMO Play browser dependencies (#467)\n\nUse the async Mermaid 10 renderer and replace the previous graph.\n\nKeep YAML 1 consumers separate from the Monaco YAML 2 upgrade.\n\nKaTeX remains on 0.16.x as required by Mermaid 10.9.8. The fix for\n\nGHSA-238p-pmpm-9mq7 requires 0.18.2 or a compatible backport.\n\nCo-authored-by: Copilot <223556219+Copilot@users.noreply.github.com>\n\n* fix(play): serialize Mermaid renders and clear empty graphs\n\nKeep only the latest pending flow to prevent duplicate SVG nodes.\n\nSkip Mermaid for empty masking configurations. Refs #467.\n\nCo-authored-by: Copilot <223556219+Copilot@users.noreply.github.com>\n\n---------\n\nCo-authored-by: Copilot <223556219+Copilot@users.noreply.github.com>",
          "timestamp": "2026-12-17T19:48:18+01:00",
          "tree_id": "9518e575efe7a2d944ebe628275eb1cea12b0005",
          "url": "https://github.com/CGI-FR/PIMO/commit/f5bc76e958b9d4b5036b6850c81fc526704a0f0c"
        },
        "date": 1797533893565,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkPimoRun (github.com/cgi-fr/pimo/internal/app/pimo)",
            "value": 20470,
            "unit": "ns/op\t   16967 B/op\t     154 allocs/op",
            "extra": "569611 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRun (github.com/cgi-fr/pimo/internal/app/pimo) - ns/op",
            "value": 20470,
            "unit": "ns/op",
            "extra": "569611 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRun (github.com/cgi-fr/pimo/internal/app/pimo) - B/op",
            "value": 16967,
            "unit": "B/op",
            "extra": "569611 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRun (github.com/cgi-fr/pimo/internal/app/pimo) - allocs/op",
            "value": 154,
            "unit": "allocs/op",
            "extra": "569611 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge (github.com/cgi-fr/pimo/internal/app/pimo)",
            "value": 1254234,
            "unit": "ns/op\t  568500 B/op\t    1950 allocs/op",
            "extra": "9223 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge (github.com/cgi-fr/pimo/internal/app/pimo) - ns/op",
            "value": 1254234,
            "unit": "ns/op",
            "extra": "9223 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge (github.com/cgi-fr/pimo/internal/app/pimo) - B/op",
            "value": 568500,
            "unit": "B/op",
            "extra": "9223 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge (github.com/cgi-fr/pimo/internal/app/pimo) - allocs/op",
            "value": 1950,
            "unit": "allocs/op",
            "extra": "9223 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration (github.com/cgi-fr/pimo/internal/app/pimo)",
            "value": 1791811,
            "unit": "ns/op\t 1518155 B/op\t   20794 allocs/op",
            "extra": "6087 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration (github.com/cgi-fr/pimo/internal/app/pimo) - ns/op",
            "value": 1791811,
            "unit": "ns/op",
            "extra": "6087 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration (github.com/cgi-fr/pimo/internal/app/pimo) - B/op",
            "value": 1518155,
            "unit": "B/op",
            "extra": "6087 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration (github.com/cgi-fr/pimo/internal/app/pimo) - allocs/op",
            "value": 20794,
            "unit": "allocs/op",
            "extra": "6087 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume (github.com/cgi-fr/pimo/pkg/findincsv)",
            "value": 29333,
            "unit": "ns/op\t   23907 B/op\t     280 allocs/op",
            "extra": "425713 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume (github.com/cgi-fr/pimo/pkg/findincsv) - ns/op",
            "value": 29333,
            "unit": "ns/op",
            "extra": "425713 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume (github.com/cgi-fr/pimo/pkg/findincsv) - B/op",
            "value": 23907,
            "unit": "B/op",
            "extra": "425713 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume (github.com/cgi-fr/pimo/pkg/findincsv) - allocs/op",
            "value": 280,
            "unit": "allocs/op",
            "extra": "425713 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "44274230+adrienaury@users.noreply.github.com",
            "name": "Adrien Aury",
            "username": "adrienaury"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "a6859fc39f8a82f5c36a03ee8406651ee9d3e70f",
          "message": "fix(deps): update PIMO Play Webpack and CSS tooling (#471) (#476)\n\n* fix(deps): update PIMO Play webpack loaders and plugins\n\nUpdate webpack to 5.114 with css-loader 7, style-loader 4,\ncopy-webpack-plugin 14, html-webpack-plugin 5.6,\nstring-replace-loader 3.3 and monaco-editor-webpack-plugin 7.1.\n\nDeclare webpack-merge 6 explicitly because every webpack config imports\nit; it was only available through webpack-cli 4.\n\nPin elm-webpack-loader to 8.0.1. It tracks Elm module dependencies when\nthe development server watches the compiler, unlike 7.0.1. Releases\n8.0.2 and later quote Elm sources on Windows, which breaks compilation\nthrough Yarn's elm.cmd shim. Reuse the pinned Elm 0.19.1-6 package for\nthe loader's optional Elm dependency instead of downloading Elm 0.19.3.\n\nRemove elm-hot-webpack-loader, which no configuration uses and whose\npeer range only accepts elm-webpack-loader 7.\n\nRefs #471\n\nCo-authored-by: Copilot <223556219+Copilot@users.noreply.github.com>\n\n* fix(deps): update PIMO Play webpack-cli and development server\n\nUpdate webpack-cli to 7.3 and webpack-dev-server to 6.4. The new server\ndrops sockjs, selfsigned and node-forge, and moves to express 5,\nhttp-proxy-middleware 4, webpack-dev-middleware 8 and ws 8.23.\n\nConvert the development server proxy to the array syntax required since\nwebpack-dev-server 5. /play and /flow are still forwarded to the local\npimo play server on port 3010.\n\nwebpack-dev-server 6 requires Node.js 22.15.0 or later. The\ndevcontainer, CI and release workflows use Node.js 24 from Alpine.\n\nRefs #471\n\nCo-authored-by: Copilot <223556219+Copilot@users.noreply.github.com>\n\n* fix(deps): update PIMO Play PostCSS and Tailwind tooling\n\nUpdate postcss to 8.5, postcss-loader to 8, postcss-preset-env to 11\nand cssnano to 10, and declare autoprefixer explicitly because\npostcss.config.cjs requires it. cssnano 10 no longer depends on svgo.\n\nUpdate Tailwind CSS to 3.2.7 and keep it on 3.2.x. elm-tailwind-modules\n0.4 generates invalid Elm definitions such as from_0% for Tailwind 3.3\nand later. elm-tailwind-modules 0.5 requires a different generated API\nand the matheus23/elm-tailwind-modules-base Elm package, so it is left\nfor a dedicated change.\n\nRemove @tailwindcss/typography. No Elm module uses its prose utilities,\nthe production bundle is byte-identical without it, and every 0.5.x\nrelease pins the vulnerable postcss-selector-parser 6.0.10.\n\nRefresh brace-expansion, minimatch, lodash, rollup, picomatch and terser\nwithin their existing ranges.\n\nRefs #471\n\nCo-authored-by: Copilot <223556219+Copilot@users.noreply.github.com>\n\n* docs(play): document the PIMO Play Node.js baseline\n\nDeclare the Node.js versions required by the PIMO Play tooling in\nweb/play/package.json. cssnano 10 requires Node.js 22.22.3, 24.15.0\nor 26, and webpack-dev-server 6 requires Node.js 22.15.0 or later.\n\nExplain in CONTRIBUTING.md how the devcontainer provides Node.js and how\nto run the development server against pimo play.\n\nRefs #471\n\nCo-authored-by: Copilot <223556219+Copilot@users.noreply.github.com>\n\n* fix(deps): refresh PIMO Play webpack plugin lock entries\n\nRefresh ajv, loader-utils and micromatch within their existing ranges.\nThis removes ajv 8.11.0, loader-utils 2.0.2 and micromatch 4.0.5, which\nyarn audit still reported through webpack plugins.\n\nRefs #471\n\nCo-authored-by: Copilot <223556219+Copilot@users.noreply.github.com>\n\n* fix(play): keep Terser as the PIMO Play JavaScript minifier\n\nwebpack 5.114 minifies JavaScript with its own minifier by default. On\nthe compiled Elm application it drops the selector argument of the\nelm-css makeSnippet function, so main.js fails to parse and PIMO Play\nrenders an empty page.\n\nConfigure minimizer-webpack-plugin, which webpack already uses, with\nits Terser implementation and the compress options webpack used before.\n\nRefs #471\n\nCo-authored-by: Copilot <223556219+Copilot@users.noreply.github.com>\n\n* fix(deps): refresh PIMO Play semver lock entry\n\ncross-spawn 6.0.10, required by node-elm-compiler through the\ntargeted resolution, depends on semver@^5.5.0. Refresh only that\nlock entry from 5.7.1 to 5.7.3, which is within the existing range,\nto fix the ReDoS alerts #111 and #340 without adding a resolution\nor a direct dependency.\n\nRefs #471\n\nCo-authored-by: Copilot <223556219+Copilot@users.noreply.github.com>\n\n* chore(deps): remove unused postcss-preset-env\n\npostcss.config.cjs only loads autoprefixer and cssnano, and no\nwebpack, PostCSS or browserslist configuration references\npostcss-preset-env. Remove it instead of upgrading it: this drops\n90 of the 695 packages in yarn.lock without changing the version of\nany remaining package.\n\nBoth yarn build and yarn wasm emit byte-identical files before and\nafter the removal (201 and 203 files compared by SHA-256).\n\nRefs #471\n\nCo-authored-by: Copilot <223556219+Copilot@users.noreply.github.com>\n\n---------\n\nCo-authored-by: Copilot <223556219+Copilot@users.noreply.github.com>",
          "timestamp": "2026-12-18T14:59:11+01:00",
          "tree_id": "1e95fdbfdacf5f97c9d3b9ccb9391ea85d30d6fb",
          "url": "https://github.com/CGI-FR/PIMO/commit/a6859fc39f8a82f5c36a03ee8406651ee9d3e70f"
        },
        "date": 1797603057028,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkPimoRun (github.com/cgi-fr/pimo/internal/app/pimo)",
            "value": 26182,
            "unit": "ns/op\t   16998 B/op\t     154 allocs/op",
            "extra": "456423 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRun (github.com/cgi-fr/pimo/internal/app/pimo) - ns/op",
            "value": 26182,
            "unit": "ns/op",
            "extra": "456423 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRun (github.com/cgi-fr/pimo/internal/app/pimo) - B/op",
            "value": 16998,
            "unit": "B/op",
            "extra": "456423 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRun (github.com/cgi-fr/pimo/internal/app/pimo) - allocs/op",
            "value": 154,
            "unit": "allocs/op",
            "extra": "456423 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge (github.com/cgi-fr/pimo/internal/app/pimo)",
            "value": 1383546,
            "unit": "ns/op\t  557419 B/op\t    1946 allocs/op",
            "extra": "8295 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge (github.com/cgi-fr/pimo/internal/app/pimo) - ns/op",
            "value": 1383546,
            "unit": "ns/op",
            "extra": "8295 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge (github.com/cgi-fr/pimo/internal/app/pimo) - B/op",
            "value": 557419,
            "unit": "B/op",
            "extra": "8295 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge (github.com/cgi-fr/pimo/internal/app/pimo) - allocs/op",
            "value": 1946,
            "unit": "allocs/op",
            "extra": "8295 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration (github.com/cgi-fr/pimo/internal/app/pimo)",
            "value": 2168202,
            "unit": "ns/op\t 1518975 B/op\t   20794 allocs/op",
            "extra": "5416 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration (github.com/cgi-fr/pimo/internal/app/pimo) - ns/op",
            "value": 2168202,
            "unit": "ns/op",
            "extra": "5416 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration (github.com/cgi-fr/pimo/internal/app/pimo) - B/op",
            "value": 1518975,
            "unit": "B/op",
            "extra": "5416 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration (github.com/cgi-fr/pimo/internal/app/pimo) - allocs/op",
            "value": 20794,
            "unit": "allocs/op",
            "extra": "5416 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume (github.com/cgi-fr/pimo/pkg/findincsv)",
            "value": 34796,
            "unit": "ns/op\t   23808 B/op\t     280 allocs/op",
            "extra": "362322 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume (github.com/cgi-fr/pimo/pkg/findincsv) - ns/op",
            "value": 34796,
            "unit": "ns/op",
            "extra": "362322 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume (github.com/cgi-fr/pimo/pkg/findincsv) - B/op",
            "value": 23808,
            "unit": "B/op",
            "extra": "362322 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume (github.com/cgi-fr/pimo/pkg/findincsv) - allocs/op",
            "value": 280,
            "unit": "allocs/op",
            "extra": "362322 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "44274230+adrienaury@users.noreply.github.com",
            "name": "Adrien Aury",
            "username": "adrienaury"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "97b965ec95a8baf55ced2e23fdd52be0e4a93d59",
          "message": "ci(play): automate npm updates and freeze web builds (#469) (#477)\n\n* chore(deps): group weekly PIMO Play version updates (#469)\n\nCo-authored-by: Copilot <223556219+Copilot@users.noreply.github.com>\n\n* ci(play): freeze Yarn installs and check every built chunk (#469)\n\nCo-authored-by: Copilot <223556219+Copilot@users.noreply.github.com>\n\n---------\n\nCo-authored-by: Copilot <223556219+Copilot@users.noreply.github.com>",
          "timestamp": "2026-12-18T15:41:56+01:00",
          "tree_id": "a41540ec06e9357e06af5ca79f4551a5ec17c051",
          "url": "https://github.com/CGI-FR/PIMO/commit/97b965ec95a8baf55ced2e23fdd52be0e4a93d59"
        },
        "date": 1797605609791,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkPimoRun (github.com/cgi-fr/pimo/internal/app/pimo)",
            "value": 24183,
            "unit": "ns/op\t   16980 B/op\t     154 allocs/op",
            "extra": "480865 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRun (github.com/cgi-fr/pimo/internal/app/pimo) - ns/op",
            "value": 24183,
            "unit": "ns/op",
            "extra": "480865 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRun (github.com/cgi-fr/pimo/internal/app/pimo) - B/op",
            "value": 16980,
            "unit": "B/op",
            "extra": "480865 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRun (github.com/cgi-fr/pimo/internal/app/pimo) - allocs/op",
            "value": 154,
            "unit": "allocs/op",
            "extra": "480865 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge (github.com/cgi-fr/pimo/internal/app/pimo)",
            "value": 1311540,
            "unit": "ns/op\t  556271 B/op\t    1946 allocs/op",
            "extra": "8924 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge (github.com/cgi-fr/pimo/internal/app/pimo) - ns/op",
            "value": 1311540,
            "unit": "ns/op",
            "extra": "8924 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge (github.com/cgi-fr/pimo/internal/app/pimo) - B/op",
            "value": 556271,
            "unit": "B/op",
            "extra": "8924 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge (github.com/cgi-fr/pimo/internal/app/pimo) - allocs/op",
            "value": 1946,
            "unit": "allocs/op",
            "extra": "8924 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration (github.com/cgi-fr/pimo/internal/app/pimo)",
            "value": 2069530,
            "unit": "ns/op\t 1519141 B/op\t   20794 allocs/op",
            "extra": "5634 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration (github.com/cgi-fr/pimo/internal/app/pimo) - ns/op",
            "value": 2069530,
            "unit": "ns/op",
            "extra": "5634 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration (github.com/cgi-fr/pimo/internal/app/pimo) - B/op",
            "value": 1519141,
            "unit": "B/op",
            "extra": "5634 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration (github.com/cgi-fr/pimo/internal/app/pimo) - allocs/op",
            "value": 20794,
            "unit": "allocs/op",
            "extra": "5634 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume (github.com/cgi-fr/pimo/pkg/findincsv)",
            "value": 34191,
            "unit": "ns/op\t   23989 B/op\t     280 allocs/op",
            "extra": "367593 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume (github.com/cgi-fr/pimo/pkg/findincsv) - ns/op",
            "value": 34191,
            "unit": "ns/op",
            "extra": "367593 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume (github.com/cgi-fr/pimo/pkg/findincsv) - B/op",
            "value": 23989,
            "unit": "B/op",
            "extra": "367593 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume (github.com/cgi-fr/pimo/pkg/findincsv) - allocs/op",
            "value": 280,
            "unit": "allocs/op",
            "extra": "367593 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "44274230+adrienaury@users.noreply.github.com",
            "name": "Adrien Aury",
            "username": "adrienaury"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "5de36e6f5f3446d2c76f5231998fbb2f90ca8870",
          "message": "fix(deps): pin PIMO Play elm-test to 0.19.1-revision18 (#483)\n\nKeep Yarn Classic from selecting 0.19.1 on a targeted refresh.\n\nPart of #466\n\nCo-authored-by: Copilot <223556219+Copilot@users.noreply.github.com>",
          "timestamp": "2026-12-18T16:56:50+01:00",
          "tree_id": "9cd93ac6af1901fc866a94e83910f1a505798718",
          "url": "https://github.com/CGI-FR/PIMO/commit/5de36e6f5f3446d2c76f5231998fbb2f90ca8870"
        },
        "date": 1797610048653,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkPimoRun (github.com/cgi-fr/pimo/internal/app/pimo)",
            "value": 23816,
            "unit": "ns/op\t   16996 B/op\t     154 allocs/op",
            "extra": "492835 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRun (github.com/cgi-fr/pimo/internal/app/pimo) - ns/op",
            "value": 23816,
            "unit": "ns/op",
            "extra": "492835 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRun (github.com/cgi-fr/pimo/internal/app/pimo) - B/op",
            "value": 16996,
            "unit": "B/op",
            "extra": "492835 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRun (github.com/cgi-fr/pimo/internal/app/pimo) - allocs/op",
            "value": 154,
            "unit": "allocs/op",
            "extra": "492835 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge (github.com/cgi-fr/pimo/internal/app/pimo)",
            "value": 1278552,
            "unit": "ns/op\t  566689 B/op\t    1949 allocs/op",
            "extra": "9225 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge (github.com/cgi-fr/pimo/internal/app/pimo) - ns/op",
            "value": 1278552,
            "unit": "ns/op",
            "extra": "9225 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge (github.com/cgi-fr/pimo/internal/app/pimo) - B/op",
            "value": 566689,
            "unit": "B/op",
            "extra": "9225 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge (github.com/cgi-fr/pimo/internal/app/pimo) - allocs/op",
            "value": 1949,
            "unit": "allocs/op",
            "extra": "9225 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration (github.com/cgi-fr/pimo/internal/app/pimo)",
            "value": 2086856,
            "unit": "ns/op\t 1518070 B/op\t   20794 allocs/op",
            "extra": "5818 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration (github.com/cgi-fr/pimo/internal/app/pimo) - ns/op",
            "value": 2086856,
            "unit": "ns/op",
            "extra": "5818 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration (github.com/cgi-fr/pimo/internal/app/pimo) - B/op",
            "value": 1518070,
            "unit": "B/op",
            "extra": "5818 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration (github.com/cgi-fr/pimo/internal/app/pimo) - allocs/op",
            "value": 20794,
            "unit": "allocs/op",
            "extra": "5818 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume (github.com/cgi-fr/pimo/pkg/findincsv)",
            "value": 31130,
            "unit": "ns/op\t   23839 B/op\t     280 allocs/op",
            "extra": "389005 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume (github.com/cgi-fr/pimo/pkg/findincsv) - ns/op",
            "value": 31130,
            "unit": "ns/op",
            "extra": "389005 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume (github.com/cgi-fr/pimo/pkg/findincsv) - B/op",
            "value": 23839,
            "unit": "B/op",
            "extra": "389005 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume (github.com/cgi-fr/pimo/pkg/findincsv) - allocs/op",
            "value": 280,
            "unit": "allocs/op",
            "extra": "389005 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "686a4ece3d670a80e35aad6c3527ae071360c64e",
          "message": "chore(deps): bump mermaid from 10.9.8 to 12.4.1 in /web/play (#482)\n\nBumps [mermaid](https://github.com/mermaid-js/mermaid/tree/HEAD/packages/mermaid) from 10.9.8 to 12.4.1.\n- [Release notes](https://github.com/mermaid-js/mermaid/releases)\n- [Changelog](https://github.com/mermaid-js/mermaid/blob/mermaid@12.4.1/packages/mermaid/CHANGELOG.md)\n- [Commits](https://github.com/mermaid-js/mermaid/commits/mermaid@12.4.1/packages/mermaid)\n\n---\nupdated-dependencies:\n- dependency-name: mermaid\n  dependency-version: 12.4.1\n  dependency-type: direct:production\n  update-type: version-update:semver-major\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2026-12-18T19:18:49+01:00",
          "tree_id": "7c29268b4441fcde82e7867dcf20b23a01c63112",
          "url": "https://github.com/CGI-FR/PIMO/commit/686a4ece3d670a80e35aad6c3527ae071360c64e"
        },
        "date": 1797618587743,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkPimoRun (github.com/cgi-fr/pimo/internal/app/pimo)",
            "value": 21068,
            "unit": "ns/op\t   16997 B/op\t     154 allocs/op",
            "extra": "560314 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRun (github.com/cgi-fr/pimo/internal/app/pimo) - ns/op",
            "value": 21068,
            "unit": "ns/op",
            "extra": "560314 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRun (github.com/cgi-fr/pimo/internal/app/pimo) - B/op",
            "value": 16997,
            "unit": "B/op",
            "extra": "560314 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRun (github.com/cgi-fr/pimo/internal/app/pimo) - allocs/op",
            "value": 154,
            "unit": "allocs/op",
            "extra": "560314 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge (github.com/cgi-fr/pimo/internal/app/pimo)",
            "value": 1315806,
            "unit": "ns/op\t  570246 B/op\t    1951 allocs/op",
            "extra": "9135 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge (github.com/cgi-fr/pimo/internal/app/pimo) - ns/op",
            "value": 1315806,
            "unit": "ns/op",
            "extra": "9135 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge (github.com/cgi-fr/pimo/internal/app/pimo) - B/op",
            "value": 570246,
            "unit": "B/op",
            "extra": "9135 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge (github.com/cgi-fr/pimo/internal/app/pimo) - allocs/op",
            "value": 1951,
            "unit": "allocs/op",
            "extra": "9135 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration (github.com/cgi-fr/pimo/internal/app/pimo)",
            "value": 1821992,
            "unit": "ns/op\t 1518678 B/op\t   20794 allocs/op",
            "extra": "6212 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration (github.com/cgi-fr/pimo/internal/app/pimo) - ns/op",
            "value": 1821992,
            "unit": "ns/op",
            "extra": "6212 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration (github.com/cgi-fr/pimo/internal/app/pimo) - B/op",
            "value": 1518678,
            "unit": "B/op",
            "extra": "6212 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration (github.com/cgi-fr/pimo/internal/app/pimo) - allocs/op",
            "value": 20794,
            "unit": "allocs/op",
            "extra": "6212 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume (github.com/cgi-fr/pimo/pkg/findincsv)",
            "value": 30013,
            "unit": "ns/op\t   23895 B/op\t     280 allocs/op",
            "extra": "427609 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume (github.com/cgi-fr/pimo/pkg/findincsv) - ns/op",
            "value": 30013,
            "unit": "ns/op",
            "extra": "427609 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume (github.com/cgi-fr/pimo/pkg/findincsv) - B/op",
            "value": 23895,
            "unit": "B/op",
            "extra": "427609 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume (github.com/cgi-fr/pimo/pkg/findincsv) - allocs/op",
            "value": 280,
            "unit": "allocs/op",
            "extra": "427609 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "ba85b3a4fb8306a5e327a35b5ff820e5b2aa5fb1",
          "message": "chore(deps): bump github.com/rs/zerolog from 1.34.0 to 1.35.1 (#474)\n\nBumps [github.com/rs/zerolog](https://github.com/rs/zerolog) from 1.34.0 to 1.35.1.\n- [Commits](https://github.com/rs/zerolog/compare/v1.34.0...v1.35.1)\n\n---\nupdated-dependencies:\n- dependency-name: github.com/rs/zerolog\n  dependency-version: 1.35.1\n  dependency-type: direct:production\n  update-type: version-update:semver-minor\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2026-12-19T09:37:43+01:00",
          "tree_id": "49d08e9725796d8223afaa3d41afbde00d2d383a",
          "url": "https://github.com/CGI-FR/PIMO/commit/ba85b3a4fb8306a5e327a35b5ff820e5b2aa5fb1"
        },
        "date": 1797669975892,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkPimoRun (github.com/cgi-fr/pimo/internal/app/pimo)",
            "value": 15682,
            "unit": "ns/op\t   17002 B/op\t     154 allocs/op",
            "extra": "782979 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRun (github.com/cgi-fr/pimo/internal/app/pimo) - ns/op",
            "value": 15682,
            "unit": "ns/op",
            "extra": "782979 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRun (github.com/cgi-fr/pimo/internal/app/pimo) - B/op",
            "value": 17002,
            "unit": "B/op",
            "extra": "782979 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRun (github.com/cgi-fr/pimo/internal/app/pimo) - allocs/op",
            "value": 154,
            "unit": "allocs/op",
            "extra": "782979 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge (github.com/cgi-fr/pimo/internal/app/pimo)",
            "value": 945250,
            "unit": "ns/op\t  564713 B/op\t    1949 allocs/op",
            "extra": "12801 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge (github.com/cgi-fr/pimo/internal/app/pimo) - ns/op",
            "value": 945250,
            "unit": "ns/op",
            "extra": "12801 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge (github.com/cgi-fr/pimo/internal/app/pimo) - B/op",
            "value": 564713,
            "unit": "B/op",
            "extra": "12801 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge (github.com/cgi-fr/pimo/internal/app/pimo) - allocs/op",
            "value": 1949,
            "unit": "allocs/op",
            "extra": "12801 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration (github.com/cgi-fr/pimo/internal/app/pimo)",
            "value": 1373456,
            "unit": "ns/op\t 1519322 B/op\t   20793 allocs/op",
            "extra": "8654 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration (github.com/cgi-fr/pimo/internal/app/pimo) - ns/op",
            "value": 1373456,
            "unit": "ns/op",
            "extra": "8654 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration (github.com/cgi-fr/pimo/internal/app/pimo) - B/op",
            "value": 1519322,
            "unit": "B/op",
            "extra": "8654 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration (github.com/cgi-fr/pimo/internal/app/pimo) - allocs/op",
            "value": 20793,
            "unit": "allocs/op",
            "extra": "8654 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume (github.com/cgi-fr/pimo/pkg/findincsv)",
            "value": 22764,
            "unit": "ns/op\t   23967 B/op\t     280 allocs/op",
            "extra": "587478 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume (github.com/cgi-fr/pimo/pkg/findincsv) - ns/op",
            "value": 22764,
            "unit": "ns/op",
            "extra": "587478 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume (github.com/cgi-fr/pimo/pkg/findincsv) - B/op",
            "value": 23967,
            "unit": "B/op",
            "extra": "587478 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume (github.com/cgi-fr/pimo/pkg/findincsv) - allocs/op",
            "value": 280,
            "unit": "allocs/op",
            "extra": "587478 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "0b0a00f29b6658993f8dfc56a7290f37d0031b36",
          "message": "chore(deps): bump github.com/mattn/go-isatty from 0.0.22 to 0.0.24 (#475)\n\nBumps [github.com/mattn/go-isatty](https://github.com/mattn/go-isatty) from 0.0.22 to 0.0.24.\n- [Commits](https://github.com/mattn/go-isatty/compare/v0.0.22...v0.0.24)\n\n---\nupdated-dependencies:\n- dependency-name: github.com/mattn/go-isatty\n  dependency-version: 0.0.24\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2026-12-19T10:22:37+01:00",
          "tree_id": "a43ba14b37b1885649dd0644298057aa99f0a35d",
          "url": "https://github.com/CGI-FR/PIMO/commit/0b0a00f29b6658993f8dfc56a7290f37d0031b36"
        },
        "date": 1797672815215,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkPimoRun (github.com/cgi-fr/pimo/internal/app/pimo)",
            "value": 22573,
            "unit": "ns/op\t   16967 B/op\t     154 allocs/op",
            "extra": "517406 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRun (github.com/cgi-fr/pimo/internal/app/pimo) - ns/op",
            "value": 22573,
            "unit": "ns/op",
            "extra": "517406 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRun (github.com/cgi-fr/pimo/internal/app/pimo) - B/op",
            "value": 16967,
            "unit": "B/op",
            "extra": "517406 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRun (github.com/cgi-fr/pimo/internal/app/pimo) - allocs/op",
            "value": 154,
            "unit": "allocs/op",
            "extra": "517406 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge (github.com/cgi-fr/pimo/internal/app/pimo)",
            "value": 1376666,
            "unit": "ns/op\t  556047 B/op\t    1945 allocs/op",
            "extra": "8716 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge (github.com/cgi-fr/pimo/internal/app/pimo) - ns/op",
            "value": 1376666,
            "unit": "ns/op",
            "extra": "8716 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge (github.com/cgi-fr/pimo/internal/app/pimo) - B/op",
            "value": 556047,
            "unit": "B/op",
            "extra": "8716 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge (github.com/cgi-fr/pimo/internal/app/pimo) - allocs/op",
            "value": 1945,
            "unit": "allocs/op",
            "extra": "8716 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration (github.com/cgi-fr/pimo/internal/app/pimo)",
            "value": 1892860,
            "unit": "ns/op\t 1519508 B/op\t   20794 allocs/op",
            "extra": "6327 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration (github.com/cgi-fr/pimo/internal/app/pimo) - ns/op",
            "value": 1892860,
            "unit": "ns/op",
            "extra": "6327 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration (github.com/cgi-fr/pimo/internal/app/pimo) - B/op",
            "value": 1519508,
            "unit": "B/op",
            "extra": "6327 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration (github.com/cgi-fr/pimo/internal/app/pimo) - allocs/op",
            "value": 20794,
            "unit": "allocs/op",
            "extra": "6327 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume (github.com/cgi-fr/pimo/pkg/findincsv)",
            "value": 33197,
            "unit": "ns/op\t   23908 B/op\t     280 allocs/op",
            "extra": "378890 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume (github.com/cgi-fr/pimo/pkg/findincsv) - ns/op",
            "value": 33197,
            "unit": "ns/op",
            "extra": "378890 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume (github.com/cgi-fr/pimo/pkg/findincsv) - B/op",
            "value": 23908,
            "unit": "B/op",
            "extra": "378890 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume (github.com/cgi-fr/pimo/pkg/findincsv) - allocs/op",
            "value": 280,
            "unit": "allocs/op",
            "extra": "378890 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "b6b4353e8ff2470662a42be1e4840ca63805d3fd",
          "message": "chore(deps): bump monaco-yaml from 4.0.0-alpha.3 to 4.0.4 in /web/play (#480)\n\nBumps [monaco-yaml](https://github.com/remcohaszing/monaco-yaml) from 4.0.0-alpha.3 to 4.0.4.\n- [Release notes](https://github.com/remcohaszing/monaco-yaml/releases)\n- [Commits](https://github.com/remcohaszing/monaco-yaml/compare/v4.0.0-alpha.3...v4.0.4)\n\n---\nupdated-dependencies:\n- dependency-name: monaco-yaml\n  dependency-version: 4.0.4\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2026-12-19T12:35:32+01:00",
          "tree_id": "37b55501685b2e79b3de31a2147b041e214b71d5",
          "url": "https://github.com/CGI-FR/PIMO/commit/b6b4353e8ff2470662a42be1e4840ca63805d3fd"
        },
        "date": 1797680688753,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkPimoRun (github.com/cgi-fr/pimo/internal/app/pimo)",
            "value": 17560,
            "unit": "ns/op\t   16993 B/op\t     154 allocs/op",
            "extra": "667060 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRun (github.com/cgi-fr/pimo/internal/app/pimo) - ns/op",
            "value": 17560,
            "unit": "ns/op",
            "extra": "667060 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRun (github.com/cgi-fr/pimo/internal/app/pimo) - B/op",
            "value": 16993,
            "unit": "B/op",
            "extra": "667060 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRun (github.com/cgi-fr/pimo/internal/app/pimo) - allocs/op",
            "value": 154,
            "unit": "allocs/op",
            "extra": "667060 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge (github.com/cgi-fr/pimo/internal/app/pimo)",
            "value": 1069382,
            "unit": "ns/op\t  556688 B/op\t    1945 allocs/op",
            "extra": "10000 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge (github.com/cgi-fr/pimo/internal/app/pimo) - ns/op",
            "value": 1069382,
            "unit": "ns/op",
            "extra": "10000 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge (github.com/cgi-fr/pimo/internal/app/pimo) - B/op",
            "value": 556688,
            "unit": "B/op",
            "extra": "10000 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge (github.com/cgi-fr/pimo/internal/app/pimo) - allocs/op",
            "value": 1945,
            "unit": "allocs/op",
            "extra": "10000 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration (github.com/cgi-fr/pimo/internal/app/pimo)",
            "value": 1477695,
            "unit": "ns/op\t 1517893 B/op\t   20793 allocs/op",
            "extra": "8248 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration (github.com/cgi-fr/pimo/internal/app/pimo) - ns/op",
            "value": 1477695,
            "unit": "ns/op",
            "extra": "8248 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration (github.com/cgi-fr/pimo/internal/app/pimo) - B/op",
            "value": 1517893,
            "unit": "B/op",
            "extra": "8248 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration (github.com/cgi-fr/pimo/internal/app/pimo) - allocs/op",
            "value": 20793,
            "unit": "allocs/op",
            "extra": "8248 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume (github.com/cgi-fr/pimo/pkg/findincsv)",
            "value": 24957,
            "unit": "ns/op\t   23817 B/op\t     280 allocs/op",
            "extra": "494080 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume (github.com/cgi-fr/pimo/pkg/findincsv) - ns/op",
            "value": 24957,
            "unit": "ns/op",
            "extra": "494080 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume (github.com/cgi-fr/pimo/pkg/findincsv) - B/op",
            "value": 23817,
            "unit": "B/op",
            "extra": "494080 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume (github.com/cgi-fr/pimo/pkg/findincsv) - allocs/op",
            "value": 280,
            "unit": "allocs/op",
            "extra": "494080 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "44274230+adrienaury@users.noreply.github.com",
            "name": "Adrien Aury",
            "username": "adrienaury"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "d7b256db33c7f70d9f56555e2b24e7d17dff1ab0",
          "message": "fix(play): migrate to elm-tailwind-modules 0.5.0 (#484)\n\n* chore(deps-dev): bump elm-tailwind-modules\n\nBumps the play-elm group with 1 update in the /web/play directory: [elm-tailwind-modules](https://github.com/matheus23/elm-tailwind-modules).\n\n\nUpdates `elm-tailwind-modules` from 0.4.1 to 0.5.0\n- [Changelog](https://github.com/matheus23/elm-tailwind-modules/blob/master/CHANGELOG.md)\n- [Commits](https://github.com/matheus23/elm-tailwind-modules/commits)\n\n---\nupdated-dependencies:\n- dependency-name: elm-tailwind-modules\n  dependency-version: 0.5.0\n  dependency-type: direct:development\n  update-type: version-update:semver-minor\n  dependency-group: play-elm\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\n\n* fix(play): migrate to elm-tailwind-modules 0.5.0 color API\n\nelm-tailwind-modules 0.5.0 generates a Tailwind.Theme module and color\nutilities that take a color argument (bg_blue_500 -> bg_color blue_500).\nThe generated code also needs the matheus23/elm-tailwind-modules-base\nElm package.\n\n- add matheus23/elm-tailwind-modules-base 1.0.0 to elm.json\n- import Tailwind.Theme and use text_color, bg_color and border_color\n\nThe computed styles of PIMO Play are unchanged.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01EgtLyGUetL7aBVVVC5Yshm\n\n---------\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>\nCo-authored-by: Claude <noreply@anthropic.com>",
          "timestamp": "2026-12-19T13:24:18+01:00",
          "tree_id": "5aa950de254d5c8320d756cd7bfab05b84a1f459",
          "url": "https://github.com/CGI-FR/PIMO/commit/d7b256db33c7f70d9f56555e2b24e7d17dff1ab0"
        },
        "date": 1797683459657,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkPimoRun (github.com/cgi-fr/pimo/internal/app/pimo)",
            "value": 15604,
            "unit": "ns/op\t   16989 B/op\t     154 allocs/op",
            "extra": "735340 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRun (github.com/cgi-fr/pimo/internal/app/pimo) - ns/op",
            "value": 15604,
            "unit": "ns/op",
            "extra": "735340 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRun (github.com/cgi-fr/pimo/internal/app/pimo) - B/op",
            "value": 16989,
            "unit": "B/op",
            "extra": "735340 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRun (github.com/cgi-fr/pimo/internal/app/pimo) - allocs/op",
            "value": 154,
            "unit": "allocs/op",
            "extra": "735340 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge (github.com/cgi-fr/pimo/internal/app/pimo)",
            "value": 945485,
            "unit": "ns/op\t  571193 B/op\t    1951 allocs/op",
            "extra": "12610 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge (github.com/cgi-fr/pimo/internal/app/pimo) - ns/op",
            "value": 945485,
            "unit": "ns/op",
            "extra": "12610 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge (github.com/cgi-fr/pimo/internal/app/pimo) - B/op",
            "value": 571193,
            "unit": "B/op",
            "extra": "12610 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge (github.com/cgi-fr/pimo/internal/app/pimo) - allocs/op",
            "value": 1951,
            "unit": "allocs/op",
            "extra": "12610 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration (github.com/cgi-fr/pimo/internal/app/pimo)",
            "value": 1291263,
            "unit": "ns/op\t 1518910 B/op\t   20793 allocs/op",
            "extra": "9196 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration (github.com/cgi-fr/pimo/internal/app/pimo) - ns/op",
            "value": 1291263,
            "unit": "ns/op",
            "extra": "9196 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration (github.com/cgi-fr/pimo/internal/app/pimo) - B/op",
            "value": 1518910,
            "unit": "B/op",
            "extra": "9196 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration (github.com/cgi-fr/pimo/internal/app/pimo) - allocs/op",
            "value": 20793,
            "unit": "allocs/op",
            "extra": "9196 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume (github.com/cgi-fr/pimo/pkg/findincsv)",
            "value": 23679,
            "unit": "ns/op\t   23991 B/op\t     280 allocs/op",
            "extra": "582313 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume (github.com/cgi-fr/pimo/pkg/findincsv) - ns/op",
            "value": 23679,
            "unit": "ns/op",
            "extra": "582313 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume (github.com/cgi-fr/pimo/pkg/findincsv) - B/op",
            "value": 23991,
            "unit": "B/op",
            "extra": "582313 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume (github.com/cgi-fr/pimo/pkg/findincsv) - allocs/op",
            "value": 280,
            "unit": "allocs/op",
            "extra": "582313 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "44274230+adrienaury@users.noreply.github.com",
            "name": "Adrien Aury",
            "username": "adrienaury"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "6d8cc36d94d085403ff57021efcf6dcba8b590af",
          "message": "fix(play): update monaco-editor to 0.58, monaco-yaml to 5, d3 and lz-string (#485)\n\n* chore(deps-dev): bump elm-tailwind-modules\n\nBumps the play-elm group with 1 update in the /web/play directory: [elm-tailwind-modules](https://github.com/matheus23/elm-tailwind-modules).\n\n\nUpdates `elm-tailwind-modules` from 0.4.1 to 0.5.0\n- [Changelog](https://github.com/matheus23/elm-tailwind-modules/blob/master/CHANGELOG.md)\n- [Commits](https://github.com/matheus23/elm-tailwind-modules/commits)\n\n---\nupdated-dependencies:\n- dependency-name: elm-tailwind-modules\n  dependency-version: 0.5.0\n  dependency-type: direct:development\n  update-type: version-update:semver-minor\n  dependency-group: play-elm\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\n\n* fix(play): migrate to elm-tailwind-modules 0.5.0 color API\n\nelm-tailwind-modules 0.5.0 generates a Tailwind.Theme module and color\nutilities that take a color argument (bg_blue_500 -> bg_color blue_500).\nThe generated code also needs the matheus23/elm-tailwind-modules-base\nElm package.\n\n- add matheus23/elm-tailwind-modules-base 1.0.0 to elm.json\n- import Tailwind.Theme and use text_color, bg_color and border_color\n\nThe computed styles of PIMO Play are unchanged.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01EgtLyGUetL7aBVVVC5Yshm\n\n* fix(play): update monaco-editor to 0.58, monaco-yaml to 5, d3 and lz-string\n\nSupersedes the Dependabot play-browser group update (d3 7.9.2,\nlz-string 1.5.0, monaco-editor 0.58.0), which broke the PIMO Play build,\nand the changes needed to make it work:\n\n- monaco-yaml 4 imports a monaco-editor path that the \"exports\" field of\n  monaco-editor >= 0.56 no longer resolves: update to monaco-yaml 5.5.1\n  and its configureMonacoYaml API.\n- import the light monaco-editor/editor entry point: the monaco-editor\n  entry point now loads every language and feature, which\n  monaco-editor-webpack-plugin no longer trims to yaml and json (the\n  site would double in size).\n- alias the pre-0.56 editor worker path still imported by\n  monaco-worker-manager (used by the monaco-yaml worker).\n- monaco-worker-manager creates the YAML worker with the createWebWorker\n  options { moduleId, label, createData } that monaco-editor 0.58 ignores,\n  so YAML validation, completion and hover silently stopped working.\n  Create the worker from MonacoEnvironment and pass it with the new API.\n- deduplicate d3 in yarn.lock so mermaid and PIMO Play share d3 7.9.2.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01EgtLyGUetL7aBVVVC5Yshm\n\n---------\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>\nCo-authored-by: Claude <noreply@anthropic.com>",
          "timestamp": "2026-12-19T13:38:19+01:00",
          "tree_id": "275509678a8c92f1a57b03afdca7af92bc0422c1",
          "url": "https://github.com/CGI-FR/PIMO/commit/6d8cc36d94d085403ff57021efcf6dcba8b590af"
        },
        "date": 1797684337764,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkPimoRun (github.com/cgi-fr/pimo/internal/app/pimo)",
            "value": 17639,
            "unit": "ns/op\t   16974 B/op\t     154 allocs/op",
            "extra": "691120 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRun (github.com/cgi-fr/pimo/internal/app/pimo) - ns/op",
            "value": 17639,
            "unit": "ns/op",
            "extra": "691120 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRun (github.com/cgi-fr/pimo/internal/app/pimo) - B/op",
            "value": 16974,
            "unit": "B/op",
            "extra": "691120 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRun (github.com/cgi-fr/pimo/internal/app/pimo) - allocs/op",
            "value": 154,
            "unit": "allocs/op",
            "extra": "691120 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge (github.com/cgi-fr/pimo/internal/app/pimo)",
            "value": 1047484,
            "unit": "ns/op\t  556173 B/op\t    1945 allocs/op",
            "extra": "10000 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge (github.com/cgi-fr/pimo/internal/app/pimo) - ns/op",
            "value": 1047484,
            "unit": "ns/op",
            "extra": "10000 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge (github.com/cgi-fr/pimo/internal/app/pimo) - B/op",
            "value": 556173,
            "unit": "B/op",
            "extra": "10000 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge (github.com/cgi-fr/pimo/internal/app/pimo) - allocs/op",
            "value": 1945,
            "unit": "allocs/op",
            "extra": "10000 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration (github.com/cgi-fr/pimo/internal/app/pimo)",
            "value": 1450820,
            "unit": "ns/op\t 1518666 B/op\t   20793 allocs/op",
            "extra": "8072 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration (github.com/cgi-fr/pimo/internal/app/pimo) - ns/op",
            "value": 1450820,
            "unit": "ns/op",
            "extra": "8072 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration (github.com/cgi-fr/pimo/internal/app/pimo) - B/op",
            "value": 1518666,
            "unit": "B/op",
            "extra": "8072 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration (github.com/cgi-fr/pimo/internal/app/pimo) - allocs/op",
            "value": 20793,
            "unit": "allocs/op",
            "extra": "8072 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume (github.com/cgi-fr/pimo/pkg/findincsv)",
            "value": 25762,
            "unit": "ns/op\t   23864 B/op\t     280 allocs/op",
            "extra": "485179 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume (github.com/cgi-fr/pimo/pkg/findincsv) - ns/op",
            "value": 25762,
            "unit": "ns/op",
            "extra": "485179 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume (github.com/cgi-fr/pimo/pkg/findincsv) - B/op",
            "value": 23864,
            "unit": "B/op",
            "extra": "485179 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume (github.com/cgi-fr/pimo/pkg/findincsv) - allocs/op",
            "value": 280,
            "unit": "allocs/op",
            "extra": "485179 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "44274230+adrienaury@users.noreply.github.com",
            "name": "Adrien Aury",
            "username": "adrienaury"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "97582c0cad9aa2ac17991e013e77671232bfa5db",
          "message": "fix(deps): resolve monaco-editor dompurify to 3.5.1 in PIMO Play (#486)\n\nmonaco-editor 0.58 pins dompurify 3.4.17, affected by GHSA-qm7q-q8h9-jg8q\nand GHSA-hrxw-jjj6-2g2j (Dependabot alerts #300 and #301, reopened by #485).\nmonaco-editor bundles its own copy of DOMPurify and never imports this\npackage, so resolve it to 3.5.1, the version mermaid already uses.\n\nThe built site is unchanged: its modules are identical, only the webpack\nid of the dompurify module changes, now that it is hoisted.\n\n\nClaude-Session: https://claude.ai/code/session_01EgtLyGUetL7aBVVVC5Yshm\n\nCo-authored-by: Claude <noreply@anthropic.com>",
          "timestamp": "2026-12-19T14:00:14+01:00",
          "tree_id": "1252b49c48bd909e50a810163be3123b7de20be1",
          "url": "https://github.com/CGI-FR/PIMO/commit/97582c0cad9aa2ac17991e013e77671232bfa5db"
        },
        "date": 1797685650127,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkPimoRun (github.com/cgi-fr/pimo/internal/app/pimo)",
            "value": 18859,
            "unit": "ns/op\t   17004 B/op\t     154 allocs/op",
            "extra": "687889 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRun (github.com/cgi-fr/pimo/internal/app/pimo) - ns/op",
            "value": 18859,
            "unit": "ns/op",
            "extra": "687889 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRun (github.com/cgi-fr/pimo/internal/app/pimo) - B/op",
            "value": 17004,
            "unit": "B/op",
            "extra": "687889 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRun (github.com/cgi-fr/pimo/internal/app/pimo) - allocs/op",
            "value": 154,
            "unit": "allocs/op",
            "extra": "687889 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge (github.com/cgi-fr/pimo/internal/app/pimo)",
            "value": 1047960,
            "unit": "ns/op\t  556582 B/op\t    1945 allocs/op",
            "extra": "10000 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge (github.com/cgi-fr/pimo/internal/app/pimo) - ns/op",
            "value": 1047960,
            "unit": "ns/op",
            "extra": "10000 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge (github.com/cgi-fr/pimo/internal/app/pimo) - B/op",
            "value": 556582,
            "unit": "B/op",
            "extra": "10000 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge (github.com/cgi-fr/pimo/internal/app/pimo) - allocs/op",
            "value": 1945,
            "unit": "allocs/op",
            "extra": "10000 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration (github.com/cgi-fr/pimo/internal/app/pimo)",
            "value": 1453185,
            "unit": "ns/op\t 1518094 B/op\t   20793 allocs/op",
            "extra": "8002 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration (github.com/cgi-fr/pimo/internal/app/pimo) - ns/op",
            "value": 1453185,
            "unit": "ns/op",
            "extra": "8002 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration (github.com/cgi-fr/pimo/internal/app/pimo) - B/op",
            "value": 1518094,
            "unit": "B/op",
            "extra": "8002 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration (github.com/cgi-fr/pimo/internal/app/pimo) - allocs/op",
            "value": 20793,
            "unit": "allocs/op",
            "extra": "8002 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume (github.com/cgi-fr/pimo/pkg/findincsv)",
            "value": 26274,
            "unit": "ns/op\t   23839 B/op\t     280 allocs/op",
            "extra": "489814 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume (github.com/cgi-fr/pimo/pkg/findincsv) - ns/op",
            "value": 26274,
            "unit": "ns/op",
            "extra": "489814 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume (github.com/cgi-fr/pimo/pkg/findincsv) - B/op",
            "value": 23839,
            "unit": "B/op",
            "extra": "489814 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume (github.com/cgi-fr/pimo/pkg/findincsv) - allocs/op",
            "value": 280,
            "unit": "allocs/op",
            "extra": "489814 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "jonatasemidio@gmail.com",
            "name": "Jonatas Emidio",
            "username": "jonatasemidio"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "7a4781704a95dfd0d119c67a3b3f6e7c6b4b9b7a",
          "message": "fix(mock): pimo mock --user panics when password is prompted (#493)\n\n* fix(mock): append prompted password to serverAuth instead of proxyAuth\n\nSigned-off-by: Jonatas Emidio <jonatasemidio@users.noreply.github.com>\n\n* doc: update CHANGELOG for version 2.0.1\n\nAdd changelog entry for version 2.0.1 fixing panic in pimo mock.\n\n---------\n\nSigned-off-by: Jonatas Emidio <jonatasemidio@users.noreply.github.com>\nCo-authored-by: Jonatas Emidio <jonatasemidio@users.noreply.github.com>\nCo-authored-by: Adrien Aury <44274230+adrienaury@users.noreply.github.com>",
          "timestamp": "2026-12-29T14:33:52+01:00",
          "tree_id": "1685a4a0d92e86e9588b42ed249df69b54c1ece7",
          "url": "https://github.com/CGI-FR/PIMO/commit/7a4781704a95dfd0d119c67a3b3f6e7c6b4b9b7a"
        },
        "date": 1798551791402,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkPimoRun (github.com/cgi-fr/pimo/internal/app/pimo)",
            "value": 27126,
            "unit": "ns/op\t   16992 B/op\t     154 allocs/op",
            "extra": "426553 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRun (github.com/cgi-fr/pimo/internal/app/pimo) - ns/op",
            "value": 27126,
            "unit": "ns/op",
            "extra": "426553 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRun (github.com/cgi-fr/pimo/internal/app/pimo) - B/op",
            "value": 16992,
            "unit": "B/op",
            "extra": "426553 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRun (github.com/cgi-fr/pimo/internal/app/pimo) - allocs/op",
            "value": 154,
            "unit": "allocs/op",
            "extra": "426553 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge (github.com/cgi-fr/pimo/internal/app/pimo)",
            "value": 1470600,
            "unit": "ns/op\t  559204 B/op\t    1947 allocs/op",
            "extra": "8054 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge (github.com/cgi-fr/pimo/internal/app/pimo) - ns/op",
            "value": 1470600,
            "unit": "ns/op",
            "extra": "8054 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge (github.com/cgi-fr/pimo/internal/app/pimo) - B/op",
            "value": 559204,
            "unit": "B/op",
            "extra": "8054 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge (github.com/cgi-fr/pimo/internal/app/pimo) - allocs/op",
            "value": 1947,
            "unit": "allocs/op",
            "extra": "8054 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration (github.com/cgi-fr/pimo/internal/app/pimo)",
            "value": 2231328,
            "unit": "ns/op\t 1517846 B/op\t   20794 allocs/op",
            "extra": "5400 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration (github.com/cgi-fr/pimo/internal/app/pimo) - ns/op",
            "value": 2231328,
            "unit": "ns/op",
            "extra": "5400 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration (github.com/cgi-fr/pimo/internal/app/pimo) - B/op",
            "value": 1517846,
            "unit": "B/op",
            "extra": "5400 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration (github.com/cgi-fr/pimo/internal/app/pimo) - allocs/op",
            "value": 20794,
            "unit": "allocs/op",
            "extra": "5400 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume (github.com/cgi-fr/pimo/pkg/findincsv)",
            "value": 37674,
            "unit": "ns/op\t   23940 B/op\t     280 allocs/op",
            "extra": "332690 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume (github.com/cgi-fr/pimo/pkg/findincsv) - ns/op",
            "value": 37674,
            "unit": "ns/op",
            "extra": "332690 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume (github.com/cgi-fr/pimo/pkg/findincsv) - B/op",
            "value": 23940,
            "unit": "B/op",
            "extra": "332690 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume (github.com/cgi-fr/pimo/pkg/findincsv) - allocs/op",
            "value": 280,
            "unit": "allocs/op",
            "extra": "332690 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "ea2972f10f99bcce4aee215352d78a5df83d1e94",
          "message": "chore(deps): bump github.com/stretchr/testify from 1.11.1 to 1.12.1 (#488)\n\nBumps [github.com/stretchr/testify](https://github.com/stretchr/testify) from 1.11.1 to 1.12.1.\n- [Release notes](https://github.com/stretchr/testify/releases)\n- [Commits](https://github.com/stretchr/testify/compare/v1.11.1...v1.12.1)\n\n---\nupdated-dependencies:\n- dependency-name: github.com/stretchr/testify\n  dependency-version: 1.12.1\n  dependency-type: direct:production\n  update-type: version-update:semver-minor\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2026-12-29T15:08:10+01:00",
          "tree_id": "e1c7c0166383d574d808476795cb2ee44c4afe45",
          "url": "https://github.com/CGI-FR/PIMO/commit/ea2972f10f99bcce4aee215352d78a5df83d1e94"
        },
        "date": 1798553681906,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkPimoRun (github.com/cgi-fr/pimo/internal/app/pimo)",
            "value": 12758,
            "unit": "ns/op\t   16981 B/op\t     154 allocs/op",
            "extra": "934958 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRun (github.com/cgi-fr/pimo/internal/app/pimo) - ns/op",
            "value": 12758,
            "unit": "ns/op",
            "extra": "934958 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRun (github.com/cgi-fr/pimo/internal/app/pimo) - B/op",
            "value": 16981,
            "unit": "B/op",
            "extra": "934958 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRun (github.com/cgi-fr/pimo/internal/app/pimo) - allocs/op",
            "value": 154,
            "unit": "allocs/op",
            "extra": "934958 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge (github.com/cgi-fr/pimo/internal/app/pimo)",
            "value": 823786,
            "unit": "ns/op\t  556183 B/op\t    1945 allocs/op",
            "extra": "14312 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge (github.com/cgi-fr/pimo/internal/app/pimo) - ns/op",
            "value": 823786,
            "unit": "ns/op",
            "extra": "14312 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge (github.com/cgi-fr/pimo/internal/app/pimo) - B/op",
            "value": 556183,
            "unit": "B/op",
            "extra": "14312 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge (github.com/cgi-fr/pimo/internal/app/pimo) - allocs/op",
            "value": 1945,
            "unit": "allocs/op",
            "extra": "14312 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration (github.com/cgi-fr/pimo/internal/app/pimo)",
            "value": 1061450,
            "unit": "ns/op\t 1517553 B/op\t   20792 allocs/op",
            "extra": "10000 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration (github.com/cgi-fr/pimo/internal/app/pimo) - ns/op",
            "value": 1061450,
            "unit": "ns/op",
            "extra": "10000 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration (github.com/cgi-fr/pimo/internal/app/pimo) - B/op",
            "value": 1517553,
            "unit": "B/op",
            "extra": "10000 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration (github.com/cgi-fr/pimo/internal/app/pimo) - allocs/op",
            "value": 20792,
            "unit": "allocs/op",
            "extra": "10000 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume (github.com/cgi-fr/pimo/pkg/findincsv)",
            "value": 20942,
            "unit": "ns/op\t   23998 B/op\t     280 allocs/op",
            "extra": "651228 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume (github.com/cgi-fr/pimo/pkg/findincsv) - ns/op",
            "value": 20942,
            "unit": "ns/op",
            "extra": "651228 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume (github.com/cgi-fr/pimo/pkg/findincsv) - B/op",
            "value": 23998,
            "unit": "B/op",
            "extra": "651228 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume (github.com/cgi-fr/pimo/pkg/findincsv) - allocs/op",
            "value": 280,
            "unit": "allocs/op",
            "extra": "651228 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "b8439e7c76442033ba1ab83a69d56474f8728932",
          "message": "chore(deps-dev): bump the play-build group in /web/play with 2 updates (#489)\n\nBumps the play-build group in /web/play with 2 updates: [cssnano](https://github.com/cssnano/cssnano) and [webpack](https://github.com/webpack/webpack).\n\n\nUpdates `cssnano` from 10.1.1 to 10.2.0\n- [Release notes](https://github.com/cssnano/cssnano/releases)\n- [Commits](https://github.com/cssnano/cssnano/compare/cssnano@10.1.1...cssnano@10.2.0)\n\nUpdates `webpack` from 5.114.0 to 5.114.1\n- [Release notes](https://github.com/webpack/webpack/releases)\n- [Changelog](https://github.com/webpack/webpack/blob/main/CHANGELOG.md)\n- [Commits](https://github.com/webpack/webpack/compare/v5.114.0...v5.114.1)\n\n---\nupdated-dependencies:\n- dependency-name: cssnano\n  dependency-version: 10.2.0\n  dependency-type: direct:development\n  update-type: version-update:semver-minor\n  dependency-group: play-build\n- dependency-name: webpack\n  dependency-version: 5.114.1\n  dependency-type: direct:development\n  update-type: version-update:semver-patch\n  dependency-group: play-build\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2026-12-29T15:11:57+01:00",
          "tree_id": "373f216b6f9896c7d662ef99c1ce6bc8b40275b6",
          "url": "https://github.com/CGI-FR/PIMO/commit/b8439e7c76442033ba1ab83a69d56474f8728932"
        },
        "date": 1798553946389,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkPimoRun (github.com/cgi-fr/pimo/internal/app/pimo)",
            "value": 16409,
            "unit": "ns/op\t   16968 B/op\t     154 allocs/op",
            "extra": "665852 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRun (github.com/cgi-fr/pimo/internal/app/pimo) - ns/op",
            "value": 16409,
            "unit": "ns/op",
            "extra": "665852 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRun (github.com/cgi-fr/pimo/internal/app/pimo) - B/op",
            "value": 16968,
            "unit": "B/op",
            "extra": "665852 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRun (github.com/cgi-fr/pimo/internal/app/pimo) - allocs/op",
            "value": 154,
            "unit": "allocs/op",
            "extra": "665852 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge (github.com/cgi-fr/pimo/internal/app/pimo)",
            "value": 1058773,
            "unit": "ns/op\t  569439 B/op\t    1950 allocs/op",
            "extra": "10000 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge (github.com/cgi-fr/pimo/internal/app/pimo) - ns/op",
            "value": 1058773,
            "unit": "ns/op",
            "extra": "10000 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge (github.com/cgi-fr/pimo/internal/app/pimo) - B/op",
            "value": 569439,
            "unit": "B/op",
            "extra": "10000 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge (github.com/cgi-fr/pimo/internal/app/pimo) - allocs/op",
            "value": 1950,
            "unit": "allocs/op",
            "extra": "10000 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration (github.com/cgi-fr/pimo/internal/app/pimo)",
            "value": 1452277,
            "unit": "ns/op\t 1518283 B/op\t   20793 allocs/op",
            "extra": "8361 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration (github.com/cgi-fr/pimo/internal/app/pimo) - ns/op",
            "value": 1452277,
            "unit": "ns/op",
            "extra": "8361 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration (github.com/cgi-fr/pimo/internal/app/pimo) - B/op",
            "value": 1518283,
            "unit": "B/op",
            "extra": "8361 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration (github.com/cgi-fr/pimo/internal/app/pimo) - allocs/op",
            "value": 20793,
            "unit": "allocs/op",
            "extra": "8361 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume (github.com/cgi-fr/pimo/pkg/findincsv)",
            "value": 24600,
            "unit": "ns/op\t   23726 B/op\t     280 allocs/op",
            "extra": "512446 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume (github.com/cgi-fr/pimo/pkg/findincsv) - ns/op",
            "value": 24600,
            "unit": "ns/op",
            "extra": "512446 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume (github.com/cgi-fr/pimo/pkg/findincsv) - B/op",
            "value": 23726,
            "unit": "B/op",
            "extra": "512446 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume (github.com/cgi-fr/pimo/pkg/findincsv) - allocs/op",
            "value": 280,
            "unit": "allocs/op",
            "extra": "512446 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "8aaadb91d06088f99d6fdde0f851c3529f503d61",
          "message": "chore(deps): bump github.com/invopop/jsonschema from 0.13.0 to 0.14.0 (#487)\n\nBumps [github.com/invopop/jsonschema](https://github.com/invopop/jsonschema) from 0.13.0 to 0.14.0.\n- [Release notes](https://github.com/invopop/jsonschema/releases)\n- [Commits](https://github.com/invopop/jsonschema/compare/v0.13.0...v0.14.0)\n\n---\nupdated-dependencies:\n- dependency-name: github.com/invopop/jsonschema\n  dependency-version: 0.14.0\n  dependency-type: direct:production\n  update-type: version-update:semver-minor\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2026-12-29T15:31:48+01:00",
          "tree_id": "5b9d96672b5102184afb6b6d598675f3e4848f3c",
          "url": "https://github.com/CGI-FR/PIMO/commit/8aaadb91d06088f99d6fdde0f851c3529f503d61"
        },
        "date": 1798555093318,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkPimoRun (github.com/cgi-fr/pimo/internal/app/pimo)",
            "value": 12714,
            "unit": "ns/op\t   16968 B/op\t     154 allocs/op",
            "extra": "923425 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRun (github.com/cgi-fr/pimo/internal/app/pimo) - ns/op",
            "value": 12714,
            "unit": "ns/op",
            "extra": "923425 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRun (github.com/cgi-fr/pimo/internal/app/pimo) - B/op",
            "value": 16968,
            "unit": "B/op",
            "extra": "923425 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRun (github.com/cgi-fr/pimo/internal/app/pimo) - allocs/op",
            "value": 154,
            "unit": "allocs/op",
            "extra": "923425 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge (github.com/cgi-fr/pimo/internal/app/pimo)",
            "value": 847155,
            "unit": "ns/op\t  556230 B/op\t    1945 allocs/op",
            "extra": "14376 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge (github.com/cgi-fr/pimo/internal/app/pimo) - ns/op",
            "value": 847155,
            "unit": "ns/op",
            "extra": "14376 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge (github.com/cgi-fr/pimo/internal/app/pimo) - B/op",
            "value": 556230,
            "unit": "B/op",
            "extra": "14376 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge (github.com/cgi-fr/pimo/internal/app/pimo) - allocs/op",
            "value": 1945,
            "unit": "allocs/op",
            "extra": "14376 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration (github.com/cgi-fr/pimo/internal/app/pimo)",
            "value": 1063095,
            "unit": "ns/op\t 1517979 B/op\t   20792 allocs/op",
            "extra": "10000 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration (github.com/cgi-fr/pimo/internal/app/pimo) - ns/op",
            "value": 1063095,
            "unit": "ns/op",
            "extra": "10000 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration (github.com/cgi-fr/pimo/internal/app/pimo) - B/op",
            "value": 1517979,
            "unit": "B/op",
            "extra": "10000 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration (github.com/cgi-fr/pimo/internal/app/pimo) - allocs/op",
            "value": 20792,
            "unit": "allocs/op",
            "extra": "10000 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume (github.com/cgi-fr/pimo/pkg/findincsv)",
            "value": 20702,
            "unit": "ns/op\t   23995 B/op\t     280 allocs/op",
            "extra": "581551 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume (github.com/cgi-fr/pimo/pkg/findincsv) - ns/op",
            "value": 20702,
            "unit": "ns/op",
            "extra": "581551 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume (github.com/cgi-fr/pimo/pkg/findincsv) - B/op",
            "value": 23995,
            "unit": "B/op",
            "extra": "581551 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume (github.com/cgi-fr/pimo/pkg/findincsv) - allocs/op",
            "value": 280,
            "unit": "allocs/op",
            "extra": "581551 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "de67946d9ef27228454e6d0c76e20bfffebfc03f",
          "message": "chore(deps-dev): bump tailwindcss from 3.2.7 to 3.4.19 in /web/play (#490)\n\nBumps [tailwindcss](https://github.com/tailwindlabs/tailwindcss/tree/HEAD/packages/tailwindcss) from 3.2.7 to 3.4.19.\n- [Release notes](https://github.com/tailwindlabs/tailwindcss/releases)\n- [Changelog](https://github.com/tailwindlabs/tailwindcss/blob/main/CHANGELOG.md)\n- [Commits](https://github.com/tailwindlabs/tailwindcss/commits/v3.4.19/packages/tailwindcss)\n\n---\nupdated-dependencies:\n- dependency-name: tailwindcss\n  dependency-version: 3.4.19\n  dependency-type: direct:development\n  update-type: version-update:semver-minor\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2026-12-29T15:36:41+01:00",
          "tree_id": "7d1ba62d9855149ba9fd913bd71ef9331f0f7516",
          "url": "https://github.com/CGI-FR/PIMO/commit/de67946d9ef27228454e6d0c76e20bfffebfc03f"
        },
        "date": 1798555577786,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkPimoRun (github.com/cgi-fr/pimo/internal/app/pimo)",
            "value": 23835,
            "unit": "ns/op\t   16973 B/op\t     154 allocs/op",
            "extra": "492873 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRun (github.com/cgi-fr/pimo/internal/app/pimo) - ns/op",
            "value": 23835,
            "unit": "ns/op",
            "extra": "492873 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRun (github.com/cgi-fr/pimo/internal/app/pimo) - B/op",
            "value": 16973,
            "unit": "B/op",
            "extra": "492873 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRun (github.com/cgi-fr/pimo/internal/app/pimo) - allocs/op",
            "value": 154,
            "unit": "allocs/op",
            "extra": "492873 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge (github.com/cgi-fr/pimo/internal/app/pimo)",
            "value": 1458535,
            "unit": "ns/op\t  557188 B/op\t    1946 allocs/op",
            "extra": "8559 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge (github.com/cgi-fr/pimo/internal/app/pimo) - ns/op",
            "value": 1458535,
            "unit": "ns/op",
            "extra": "8559 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge (github.com/cgi-fr/pimo/internal/app/pimo) - B/op",
            "value": 557188,
            "unit": "B/op",
            "extra": "8559 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge (github.com/cgi-fr/pimo/internal/app/pimo) - allocs/op",
            "value": 1946,
            "unit": "allocs/op",
            "extra": "8559 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration (github.com/cgi-fr/pimo/internal/app/pimo)",
            "value": 2006101,
            "unit": "ns/op\t 1519310 B/op\t   20794 allocs/op",
            "extra": "5953 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration (github.com/cgi-fr/pimo/internal/app/pimo) - ns/op",
            "value": 2006101,
            "unit": "ns/op",
            "extra": "5953 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration (github.com/cgi-fr/pimo/internal/app/pimo) - B/op",
            "value": 1519310,
            "unit": "B/op",
            "extra": "5953 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration (github.com/cgi-fr/pimo/internal/app/pimo) - allocs/op",
            "value": 20794,
            "unit": "allocs/op",
            "extra": "5953 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume (github.com/cgi-fr/pimo/pkg/findincsv)",
            "value": 33381,
            "unit": "ns/op\t   23845 B/op\t     280 allocs/op",
            "extra": "357064 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume (github.com/cgi-fr/pimo/pkg/findincsv) - ns/op",
            "value": 33381,
            "unit": "ns/op",
            "extra": "357064 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume (github.com/cgi-fr/pimo/pkg/findincsv) - B/op",
            "value": 23845,
            "unit": "B/op",
            "extra": "357064 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume (github.com/cgi-fr/pimo/pkg/findincsv) - allocs/op",
            "value": 280,
            "unit": "allocs/op",
            "extra": "357064 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "dd03f02ee8fe1dce51fa88b9eb72564af3434444",
          "message": "chore(deps): bump mermaid from 12.4.1 to 13.0.0 in /web/play (#491)\n\nBumps [mermaid](https://github.com/mermaid-js/mermaid/tree/HEAD/packages/mermaid) from 12.4.1 to 13.0.0.\n- [Release notes](https://github.com/mermaid-js/mermaid/releases)\n- [Changelog](https://github.com/mermaid-js/mermaid/blob/develop/packages/mermaid/CHANGELOG.md)\n- [Commits](https://github.com/mermaid-js/mermaid/commits/mermaid@13.0.0/packages/mermaid)\n\n---\nupdated-dependencies:\n- dependency-name: mermaid\n  dependency-version: 13.0.0\n  dependency-type: direct:production\n  update-type: version-update:semver-major\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2026-12-29T16:52:51+01:00",
          "tree_id": "ac9d7de0e789e74ec6dd6283acf09b191f22f660",
          "url": "https://github.com/CGI-FR/PIMO/commit/dd03f02ee8fe1dce51fa88b9eb72564af3434444"
        },
        "date": 1798559933588,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkPimoRun (github.com/cgi-fr/pimo/internal/app/pimo)",
            "value": 12284,
            "unit": "ns/op\t   16960 B/op\t     154 allocs/op",
            "extra": "990378 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRun (github.com/cgi-fr/pimo/internal/app/pimo) - ns/op",
            "value": 12284,
            "unit": "ns/op",
            "extra": "990378 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRun (github.com/cgi-fr/pimo/internal/app/pimo) - B/op",
            "value": 16960,
            "unit": "B/op",
            "extra": "990378 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRun (github.com/cgi-fr/pimo/internal/app/pimo) - allocs/op",
            "value": 154,
            "unit": "allocs/op",
            "extra": "990378 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge (github.com/cgi-fr/pimo/internal/app/pimo)",
            "value": 805246,
            "unit": "ns/op\t  556074 B/op\t    1945 allocs/op",
            "extra": "14914 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge (github.com/cgi-fr/pimo/internal/app/pimo) - ns/op",
            "value": 805246,
            "unit": "ns/op",
            "extra": "14914 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge (github.com/cgi-fr/pimo/internal/app/pimo) - B/op",
            "value": 556074,
            "unit": "B/op",
            "extra": "14914 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge (github.com/cgi-fr/pimo/internal/app/pimo) - allocs/op",
            "value": 1945,
            "unit": "allocs/op",
            "extra": "14914 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration (github.com/cgi-fr/pimo/internal/app/pimo)",
            "value": 1072474,
            "unit": "ns/op\t 1517718 B/op\t   20792 allocs/op",
            "extra": "10000 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration (github.com/cgi-fr/pimo/internal/app/pimo) - ns/op",
            "value": 1072474,
            "unit": "ns/op",
            "extra": "10000 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration (github.com/cgi-fr/pimo/internal/app/pimo) - B/op",
            "value": 1517718,
            "unit": "B/op",
            "extra": "10000 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration (github.com/cgi-fr/pimo/internal/app/pimo) - allocs/op",
            "value": 20792,
            "unit": "allocs/op",
            "extra": "10000 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume (github.com/cgi-fr/pimo/pkg/findincsv)",
            "value": 20687,
            "unit": "ns/op\t   23948 B/op\t     280 allocs/op",
            "extra": "663374 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume (github.com/cgi-fr/pimo/pkg/findincsv) - ns/op",
            "value": 20687,
            "unit": "ns/op",
            "extra": "663374 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume (github.com/cgi-fr/pimo/pkg/findincsv) - B/op",
            "value": 23948,
            "unit": "B/op",
            "extra": "663374 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume (github.com/cgi-fr/pimo/pkg/findincsv) - allocs/op",
            "value": 280,
            "unit": "allocs/op",
            "extra": "663374 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "8ce40ebf53345cba02813d5774a6dcd39ba74b7d",
          "message": "chore(deps): bump github.com/goccy/go-json from 0.10.5 to 0.12.0 (#496)\n\nBumps [github.com/goccy/go-json](https://github.com/goccy/go-json) from 0.10.5 to 0.12.0.\n- [Release notes](https://github.com/goccy/go-json/releases)\n- [Changelog](https://github.com/goccy/go-json/blob/master/CHANGELOG.md)\n- [Commits](https://github.com/goccy/go-json/compare/v0.10.5...v0.12.0)\n\n---\nupdated-dependencies:\n- dependency-name: github.com/goccy/go-json\n  dependency-version: 0.12.0\n  dependency-type: direct:production\n  update-type: version-update:semver-minor\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2026-12-30T17:23:43+01:00",
          "tree_id": "dec348ae055dae398c9b1f88d08cd6c2a0644ec1",
          "url": "https://github.com/CGI-FR/PIMO/commit/8ce40ebf53345cba02813d5774a6dcd39ba74b7d"
        },
        "date": 1798648264932,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkPimoRun (github.com/cgi-fr/pimo/internal/app/pimo)",
            "value": 17598,
            "unit": "ns/op\t   16979 B/op\t     154 allocs/op",
            "extra": "670575 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRun (github.com/cgi-fr/pimo/internal/app/pimo) - ns/op",
            "value": 17598,
            "unit": "ns/op",
            "extra": "670575 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRun (github.com/cgi-fr/pimo/internal/app/pimo) - B/op",
            "value": 16979,
            "unit": "B/op",
            "extra": "670575 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRun (github.com/cgi-fr/pimo/internal/app/pimo) - allocs/op",
            "value": 154,
            "unit": "allocs/op",
            "extra": "670575 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge (github.com/cgi-fr/pimo/internal/app/pimo)",
            "value": 1011381,
            "unit": "ns/op\t  541036 B/op\t    1941 allocs/op",
            "extra": "10000 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge (github.com/cgi-fr/pimo/internal/app/pimo) - ns/op",
            "value": 1011381,
            "unit": "ns/op",
            "extra": "10000 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge (github.com/cgi-fr/pimo/internal/app/pimo) - B/op",
            "value": 541036,
            "unit": "B/op",
            "extra": "10000 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge (github.com/cgi-fr/pimo/internal/app/pimo) - allocs/op",
            "value": 1941,
            "unit": "allocs/op",
            "extra": "10000 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration (github.com/cgi-fr/pimo/internal/app/pimo)",
            "value": 1418687,
            "unit": "ns/op\t 1519331 B/op\t   20792 allocs/op",
            "extra": "8101 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration (github.com/cgi-fr/pimo/internal/app/pimo) - ns/op",
            "value": 1418687,
            "unit": "ns/op",
            "extra": "8101 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration (github.com/cgi-fr/pimo/internal/app/pimo) - B/op",
            "value": 1519331,
            "unit": "B/op",
            "extra": "8101 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration (github.com/cgi-fr/pimo/internal/app/pimo) - allocs/op",
            "value": 20792,
            "unit": "allocs/op",
            "extra": "8101 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume (github.com/cgi-fr/pimo/pkg/findincsv)",
            "value": 26522,
            "unit": "ns/op\t   23850 B/op\t     280 allocs/op",
            "extra": "487776 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume (github.com/cgi-fr/pimo/pkg/findincsv) - ns/op",
            "value": 26522,
            "unit": "ns/op",
            "extra": "487776 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume (github.com/cgi-fr/pimo/pkg/findincsv) - B/op",
            "value": 23850,
            "unit": "B/op",
            "extra": "487776 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume (github.com/cgi-fr/pimo/pkg/findincsv) - allocs/op",
            "value": 280,
            "unit": "allocs/op",
            "extra": "487776 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "999eec2ba97416e95b99f6687c934b4afcda6874",
          "message": "chore(deps): bump github.com/mattn/go-shellwords from 1.0.12 to 1.0.18 (#495)\n\nBumps [github.com/mattn/go-shellwords](https://github.com/mattn/go-shellwords) from 1.0.12 to 1.0.18.\n- [Release notes](https://github.com/mattn/go-shellwords/releases)\n- [Commits](https://github.com/mattn/go-shellwords/compare/v1.0.12...v1.0.18)\n\n---\nupdated-dependencies:\n- dependency-name: github.com/mattn/go-shellwords\n  dependency-version: 1.0.18\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2026-12-30T17:38:32+01:00",
          "tree_id": "4bf9f8c7b94fe3e64d593f5b500939387177431c",
          "url": "https://github.com/CGI-FR/PIMO/commit/999eec2ba97416e95b99f6687c934b4afcda6874"
        },
        "date": 1798649248806,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkPimoRun (github.com/cgi-fr/pimo/internal/app/pimo)",
            "value": 25720,
            "unit": "ns/op\t   17017 B/op\t     154 allocs/op",
            "extra": "436758 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRun (github.com/cgi-fr/pimo/internal/app/pimo) - ns/op",
            "value": 25720,
            "unit": "ns/op",
            "extra": "436758 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRun (github.com/cgi-fr/pimo/internal/app/pimo) - B/op",
            "value": 17017,
            "unit": "B/op",
            "extra": "436758 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRun (github.com/cgi-fr/pimo/internal/app/pimo) - allocs/op",
            "value": 154,
            "unit": "allocs/op",
            "extra": "436758 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge (github.com/cgi-fr/pimo/internal/app/pimo)",
            "value": 1312142,
            "unit": "ns/op\t  541678 B/op\t    1930 allocs/op",
            "extra": "9126 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge (github.com/cgi-fr/pimo/internal/app/pimo) - ns/op",
            "value": 1312142,
            "unit": "ns/op",
            "extra": "9126 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge (github.com/cgi-fr/pimo/internal/app/pimo) - B/op",
            "value": 541678,
            "unit": "B/op",
            "extra": "9126 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge (github.com/cgi-fr/pimo/internal/app/pimo) - allocs/op",
            "value": 1930,
            "unit": "allocs/op",
            "extra": "9126 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration (github.com/cgi-fr/pimo/internal/app/pimo)",
            "value": 2069021,
            "unit": "ns/op\t 1520492 B/op\t   20793 allocs/op",
            "extra": "5763 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration (github.com/cgi-fr/pimo/internal/app/pimo) - ns/op",
            "value": 2069021,
            "unit": "ns/op",
            "extra": "5763 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration (github.com/cgi-fr/pimo/internal/app/pimo) - B/op",
            "value": 1520492,
            "unit": "B/op",
            "extra": "5763 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration (github.com/cgi-fr/pimo/internal/app/pimo) - allocs/op",
            "value": 20793,
            "unit": "allocs/op",
            "extra": "5763 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume (github.com/cgi-fr/pimo/pkg/findincsv)",
            "value": 34767,
            "unit": "ns/op\t   23863 B/op\t     280 allocs/op",
            "extra": "342489 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume (github.com/cgi-fr/pimo/pkg/findincsv) - ns/op",
            "value": 34767,
            "unit": "ns/op",
            "extra": "342489 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume (github.com/cgi-fr/pimo/pkg/findincsv) - B/op",
            "value": 23863,
            "unit": "B/op",
            "extra": "342489 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume (github.com/cgi-fr/pimo/pkg/findincsv) - allocs/op",
            "value": 280,
            "unit": "allocs/op",
            "extra": "342489 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "211590b6b738a4f79955fd4fcb01ea8748fbafaa",
          "message": "chore(deps): bump github.com/spf13/cast from 1.10.0 to 1.11.0 (#497)\n\nBumps [github.com/spf13/cast](https://github.com/spf13/cast) from 1.10.0 to 1.11.0.\n- [Release notes](https://github.com/spf13/cast/releases)\n- [Commits](https://github.com/spf13/cast/compare/v1.10.0...v1.11.0)\n\n---\nupdated-dependencies:\n- dependency-name: github.com/spf13/cast\n  dependency-version: 1.11.0\n  dependency-type: direct:production\n  update-type: version-update:semver-minor\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2026-12-31T11:02:50+01:00",
          "tree_id": "d881b912930eb815c1efddae52b15549e5e863bb",
          "url": "https://github.com/CGI-FR/PIMO/commit/211590b6b738a4f79955fd4fcb01ea8748fbafaa"
        },
        "date": 1798711907074,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkPimoRun (github.com/cgi-fr/pimo/internal/app/pimo)",
            "value": 25391,
            "unit": "ns/op\t   17014 B/op\t     154 allocs/op",
            "extra": "459385 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRun (github.com/cgi-fr/pimo/internal/app/pimo) - ns/op",
            "value": 25391,
            "unit": "ns/op",
            "extra": "459385 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRun (github.com/cgi-fr/pimo/internal/app/pimo) - B/op",
            "value": 17014,
            "unit": "B/op",
            "extra": "459385 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRun (github.com/cgi-fr/pimo/internal/app/pimo) - allocs/op",
            "value": 154,
            "unit": "allocs/op",
            "extra": "459385 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge (github.com/cgi-fr/pimo/internal/app/pimo)",
            "value": 1290342,
            "unit": "ns/op\t  541502 B/op\t    1930 allocs/op",
            "extra": "8910 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge (github.com/cgi-fr/pimo/internal/app/pimo) - ns/op",
            "value": 1290342,
            "unit": "ns/op",
            "extra": "8910 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge (github.com/cgi-fr/pimo/internal/app/pimo) - B/op",
            "value": 541502,
            "unit": "B/op",
            "extra": "8910 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge (github.com/cgi-fr/pimo/internal/app/pimo) - allocs/op",
            "value": 1930,
            "unit": "allocs/op",
            "extra": "8910 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration (github.com/cgi-fr/pimo/internal/app/pimo)",
            "value": 2139444,
            "unit": "ns/op\t 1520420 B/op\t   20793 allocs/op",
            "extra": "5578 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration (github.com/cgi-fr/pimo/internal/app/pimo) - ns/op",
            "value": 2139444,
            "unit": "ns/op",
            "extra": "5578 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration (github.com/cgi-fr/pimo/internal/app/pimo) - B/op",
            "value": 1520420,
            "unit": "B/op",
            "extra": "5578 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration (github.com/cgi-fr/pimo/internal/app/pimo) - allocs/op",
            "value": 20793,
            "unit": "allocs/op",
            "extra": "5578 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume (github.com/cgi-fr/pimo/pkg/findincsv)",
            "value": 34751,
            "unit": "ns/op\t   23795 B/op\t     280 allocs/op",
            "extra": "351618 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume (github.com/cgi-fr/pimo/pkg/findincsv) - ns/op",
            "value": 34751,
            "unit": "ns/op",
            "extra": "351618 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume (github.com/cgi-fr/pimo/pkg/findincsv) - B/op",
            "value": 23795,
            "unit": "B/op",
            "extra": "351618 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume (github.com/cgi-fr/pimo/pkg/findincsv) - allocs/op",
            "value": 280,
            "unit": "allocs/op",
            "extra": "351618 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "4989f3f6e2d7821d9f6eaab18e3c98848409b7c3",
          "message": "chore(deps): bump github.com/mattn/anko from 0.1.10 to 0.1.15 (#498)\n\nBumps [github.com/mattn/anko](https://github.com/mattn/anko) from 0.1.10 to 0.1.15.\n- [Commits](https://github.com/mattn/anko/compare/v0.1.10...v0.1.15)\n\n---\nupdated-dependencies:\n- dependency-name: github.com/mattn/anko\n  dependency-version: 0.1.15\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2026-12-31T12:39:47+01:00",
          "tree_id": "46c44b979601e5030eb8d74aa5fe61fe734f883a",
          "url": "https://github.com/CGI-FR/PIMO/commit/4989f3f6e2d7821d9f6eaab18e3c98848409b7c3"
        },
        "date": 1798717557166,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkPimoRun (github.com/cgi-fr/pimo/internal/app/pimo)",
            "value": 11617,
            "unit": "ns/op\t   16387 B/op\t     139 allocs/op",
            "extra": "1075113 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRun (github.com/cgi-fr/pimo/internal/app/pimo) - ns/op",
            "value": 11617,
            "unit": "ns/op",
            "extra": "1075113 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRun (github.com/cgi-fr/pimo/internal/app/pimo) - B/op",
            "value": 16387,
            "unit": "B/op",
            "extra": "1075113 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRun (github.com/cgi-fr/pimo/internal/app/pimo) - allocs/op",
            "value": 139,
            "unit": "allocs/op",
            "extra": "1075113 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge (github.com/cgi-fr/pimo/internal/app/pimo)",
            "value": 769771,
            "unit": "ns/op\t  538856 B/op\t    1913 allocs/op",
            "extra": "15500 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge (github.com/cgi-fr/pimo/internal/app/pimo) - ns/op",
            "value": 769771,
            "unit": "ns/op",
            "extra": "15500 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge (github.com/cgi-fr/pimo/internal/app/pimo) - B/op",
            "value": 538856,
            "unit": "B/op",
            "extra": "15500 times\n4 procs"
          },
          {
            "name": "BenchmarkPimoRunLarge (github.com/cgi-fr/pimo/internal/app/pimo) - allocs/op",
            "value": 1913,
            "unit": "allocs/op",
            "extra": "15500 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration (github.com/cgi-fr/pimo/internal/app/pimo)",
            "value": 1097111,
            "unit": "ns/op\t 1519315 B/op\t   20791 allocs/op",
            "extra": "10000 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration (github.com/cgi-fr/pimo/internal/app/pimo) - ns/op",
            "value": 1097111,
            "unit": "ns/op",
            "extra": "10000 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration (github.com/cgi-fr/pimo/internal/app/pimo) - B/op",
            "value": 1519315,
            "unit": "B/op",
            "extra": "10000 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVIteration (github.com/cgi-fr/pimo/internal/app/pimo) - allocs/op",
            "value": 20791,
            "unit": "allocs/op",
            "extra": "10000 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume (github.com/cgi-fr/pimo/pkg/findincsv)",
            "value": 19995,
            "unit": "ns/op\t   24027 B/op\t     280 allocs/op",
            "extra": "644559 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume (github.com/cgi-fr/pimo/pkg/findincsv) - ns/op",
            "value": 19995,
            "unit": "ns/op",
            "extra": "644559 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume (github.com/cgi-fr/pimo/pkg/findincsv) - B/op",
            "value": 24027,
            "unit": "B/op",
            "extra": "644559 times\n4 procs"
          },
          {
            "name": "BenchmarkFindInCSVLargeVolume (github.com/cgi-fr/pimo/pkg/findincsv) - allocs/op",
            "value": 280,
            "unit": "allocs/op",
            "extra": "644559 times\n4 procs"
          }
        ]
      }
    ]
  }
}