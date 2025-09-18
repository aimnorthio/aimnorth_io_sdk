/**
 * Program IDL in camelCase format in order to be used in JS/TS.
 *
 * Note that this is only a type helper and is not the actual IDL. The original
 * IDL can be found at `target/idl/options_contract.json`.
 */
export type OptionsContract = {
  "address": "DQ2X78nK3yCxbtop5kTfzUf8PpFgagBJmdR12Nzx74qT",
  "metadata": {
    "name": "optionsContract",
    "version": "0.1.0",
    "spec": "0.1.0",
    "description": "Created with Anchor"
  },
  "instructions": [
    {
      "name": "buyOptions",
      "discriminator": [
        201,
        113,
        228,
        223,
        247,
        65,
        190,
        150
      ],
      "accounts": [
        {
          "name": "payer",
          "writable": true,
          "signer": true
        },
        {
          "name": "optionsAccount",
          "writable": true
        },
        {
          "name": "orderAccount",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  111,
                  114,
                  100,
                  101,
                  114
                ]
              },
              {
                "kind": "account",
                "path": "payer"
              },
              {
                "kind": "account",
                "path": "optionsAccount"
              },
              {
                "kind": "arg",
                "path": "seedsInfo"
              }
            ]
          }
        },
        {
          "name": "userAta",
          "writable": true
        },
        {
          "name": "vaultAta",
          "writable": true
        },
        {
          "name": "feeAta",
          "writable": true
        },
        {
          "name": "vaultAuthority",
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  118,
                  97,
                  117,
                  108,
                  116,
                  95,
                  97,
                  117,
                  116,
                  104,
                  111,
                  114,
                  105,
                  116,
                  121
                ]
              }
            ]
          }
        },
        {
          "name": "settlementMint"
        },
        {
          "name": "systemConfig",
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  115,
                  121,
                  115,
                  116,
                  101,
                  109,
                  95,
                  99,
                  111,
                  110,
                  102,
                  105,
                  103
                ]
              }
            ]
          }
        },
        {
          "name": "tokenProgram"
        },
        {
          "name": "instructionsSysvar",
          "address": "Sysvar1nstructions1111111111111111111111111"
        },
        {
          "name": "systemProgram",
          "address": "11111111111111111111111111111111"
        }
      ],
      "args": [
        {
          "name": "orderAmount",
          "type": "u64"
        },
        {
          "name": "seedsInfo",
          "type": "u64"
        },
        {
          "name": "orderType",
          "type": {
            "defined": {
              "name": "orderType"
            }
          }
        },
        {
          "name": "signedPriceProof",
          "type": {
            "defined": {
              "name": "signedPriceProof"
            }
          }
        }
      ]
    },
    {
      "name": "closeOptionsPda",
      "discriminator": [
        247,
        10,
        97,
        70,
        11,
        0,
        21,
        48
      ],
      "accounts": [
        {
          "name": "payer",
          "writable": true,
          "signer": true
        },
        {
          "name": "optionsAccount",
          "writable": true
        },
        {
          "name": "systemConfig",
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  115,
                  121,
                  115,
                  116,
                  101,
                  109,
                  95,
                  99,
                  111,
                  110,
                  102,
                  105,
                  103
                ]
              }
            ]
          }
        },
        {
          "name": "systemProgram",
          "address": "11111111111111111111111111111111"
        }
      ],
      "args": []
    },
    {
      "name": "closeUserOptionsOrderPda",
      "discriminator": [
        121,
        187,
        196,
        176,
        73,
        179,
        213,
        130
      ],
      "accounts": [
        {
          "name": "payer",
          "writable": true,
          "signer": true
        },
        {
          "name": "orderAccount",
          "writable": true
        },
        {
          "name": "systemConfig",
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  115,
                  121,
                  115,
                  116,
                  101,
                  109,
                  95,
                  99,
                  111,
                  110,
                  102,
                  105,
                  103
                ]
              }
            ]
          }
        },
        {
          "name": "systemProgram",
          "address": "11111111111111111111111111111111"
        }
      ],
      "args": []
    },
    {
      "name": "commission",
      "discriminator": [
        101,
        173,
        16,
        191,
        57,
        10,
        139,
        186
      ],
      "accounts": [
        {
          "name": "payer",
          "writable": true,
          "signer": true
        },
        {
          "name": "userCommission",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  117,
                  115,
                  101,
                  114,
                  95,
                  99,
                  111,
                  109,
                  109,
                  105,
                  115,
                  115,
                  105,
                  111,
                  110
                ]
              },
              {
                "kind": "account",
                "path": "payer"
              }
            ]
          }
        },
        {
          "name": "systemConfig",
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  115,
                  121,
                  115,
                  116,
                  101,
                  109,
                  95,
                  99,
                  111,
                  110,
                  102,
                  105,
                  103
                ]
              }
            ]
          }
        },
        {
          "name": "userAta",
          "writable": true
        },
        {
          "name": "vaultAta",
          "writable": true
        },
        {
          "name": "vaultAuthority",
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  118,
                  97,
                  117,
                  108,
                  116,
                  95,
                  97,
                  117,
                  116,
                  104,
                  111,
                  114,
                  105,
                  116,
                  121
                ]
              }
            ]
          }
        },
        {
          "name": "settlementMint"
        },
        {
          "name": "tokenProgram"
        },
        {
          "name": "instructionsSysvar",
          "address": "Sysvar1nstructions1111111111111111111111111"
        },
        {
          "name": "systemProgram",
          "address": "11111111111111111111111111111111"
        }
      ],
      "args": [
        {
          "name": "signedCommissionProof",
          "type": {
            "defined": {
              "name": "signedCommissionProof"
            }
          }
        }
      ]
    },
    {
      "name": "createOptions",
      "discriminator": [
        246,
        65,
        69,
        23,
        142,
        89,
        6,
        151
      ],
      "accounts": [
        {
          "name": "payer",
          "writable": true,
          "signer": true
        },
        {
          "name": "optionsAccount",
          "writable": true
        },
        {
          "name": "vaultAta",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "account",
                "path": "vaultAuthority"
              },
              {
                "kind": "const",
                "value": [
                  6,
                  221,
                  246,
                  225,
                  215,
                  101,
                  161,
                  147,
                  217,
                  203,
                  225,
                  70,
                  206,
                  235,
                  121,
                  172,
                  28,
                  180,
                  133,
                  237,
                  95,
                  91,
                  55,
                  145,
                  58,
                  140,
                  245,
                  133,
                  126,
                  255,
                  0,
                  169
                ]
              },
              {
                "kind": "account",
                "path": "settlementMint"
              }
            ],
            "program": {
              "kind": "const",
              "value": [
                140,
                151,
                37,
                143,
                78,
                36,
                137,
                241,
                187,
                61,
                16,
                41,
                20,
                142,
                13,
                131,
                11,
                90,
                19,
                153,
                218,
                255,
                16,
                132,
                4,
                142,
                123,
                216,
                219,
                233,
                248,
                89
              ]
            }
          }
        },
        {
          "name": "vaultAuthority",
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  118,
                  97,
                  117,
                  108,
                  116,
                  95,
                  97,
                  117,
                  116,
                  104,
                  111,
                  114,
                  105,
                  116,
                  121
                ]
              }
            ]
          }
        },
        {
          "name": "settlementMint"
        },
        {
          "name": "systemConfig",
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  115,
                  121,
                  115,
                  116,
                  101,
                  109,
                  95,
                  99,
                  111,
                  110,
                  102,
                  105,
                  103
                ]
              }
            ]
          }
        },
        {
          "name": "tokenProgram"
        },
        {
          "name": "systemProgram",
          "address": "11111111111111111111111111111111"
        },
        {
          "name": "associatedTokenProgram",
          "address": "ATokenGPvbdGVxr1b2hvZbsiqW5xWH25efTNsLJA8knL"
        }
      ],
      "args": [
        {
          "name": "options",
          "type": {
            "defined": {
              "name": "options"
            }
          }
        }
      ]
    },
    {
      "name": "exerciseOptionsWithPriceProof",
      "discriminator": [
        220,
        242,
        211,
        188,
        41,
        146,
        146,
        198
      ],
      "accounts": [
        {
          "name": "payer",
          "writable": true,
          "signer": true
        },
        {
          "name": "optionsAccount",
          "writable": true
        },
        {
          "name": "orderAccount",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  111,
                  114,
                  100,
                  101,
                  114
                ]
              },
              {
                "kind": "account",
                "path": "payer"
              },
              {
                "kind": "account",
                "path": "optionsAccount"
              },
              {
                "kind": "account",
                "path": "order_account.seeds_info",
                "account": "optionsOrder"
              }
            ]
          }
        },
        {
          "name": "userAta",
          "writable": true
        },
        {
          "name": "vaultAta",
          "writable": true
        },
        {
          "name": "vaultAuthority",
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  118,
                  97,
                  117,
                  108,
                  116,
                  95,
                  97,
                  117,
                  116,
                  104,
                  111,
                  114,
                  105,
                  116,
                  121
                ]
              }
            ]
          }
        },
        {
          "name": "settlementMint"
        },
        {
          "name": "feeAta",
          "writable": true
        },
        {
          "name": "systemConfig",
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  115,
                  121,
                  115,
                  116,
                  101,
                  109,
                  95,
                  99,
                  111,
                  110,
                  102,
                  105,
                  103
                ]
              }
            ]
          }
        },
        {
          "name": "tokenProgram"
        },
        {
          "name": "instructionsSysvar",
          "address": "Sysvar1nstructions1111111111111111111111111"
        },
        {
          "name": "systemProgram",
          "address": "11111111111111111111111111111111"
        }
      ],
      "args": [
        {
          "name": "signedPriceProof",
          "type": {
            "defined": {
              "name": "signedPriceProof"
            }
          }
        }
      ]
    },
    {
      "name": "freezeOrder",
      "discriminator": [
        192,
        72,
        183,
        58,
        49,
        146,
        214,
        224
      ],
      "accounts": [
        {
          "name": "payer",
          "writable": true,
          "signer": true
        },
        {
          "name": "orderAccount",
          "writable": true
        },
        {
          "name": "systemConfig",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  115,
                  121,
                  115,
                  116,
                  101,
                  109,
                  95,
                  99,
                  111,
                  110,
                  102,
                  105,
                  103
                ]
              }
            ]
          }
        }
      ],
      "args": [
        {
          "name": "frozen",
          "type": "bool"
        }
      ]
    },
    {
      "name": "initialize",
      "discriminator": [
        175,
        175,
        109,
        31,
        13,
        152,
        155,
        237
      ],
      "accounts": [
        {
          "name": "payer",
          "writable": true,
          "signer": true
        },
        {
          "name": "systemConfig",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  115,
                  121,
                  115,
                  116,
                  101,
                  109,
                  95,
                  99,
                  111,
                  110,
                  102,
                  105,
                  103
                ]
              }
            ]
          }
        },
        {
          "name": "systemProgram",
          "address": "11111111111111111111111111111111"
        }
      ],
      "args": [
        {
          "name": "config",
          "type": {
            "defined": {
              "name": "systemConfig"
            }
          }
        }
      ]
    },
    {
      "name": "systemSetting",
      "discriminator": [
        215,
        145,
        253,
        41,
        29,
        35,
        152,
        225
      ],
      "accounts": [
        {
          "name": "payer",
          "writable": true,
          "signer": true
        },
        {
          "name": "systemConfig",
          "writable": true
        }
      ],
      "args": [
        {
          "name": "config",
          "type": {
            "defined": {
              "name": "systemConfig"
            }
          }
        }
      ]
    },
    {
      "name": "updateOptions",
      "discriminator": [
        94,
        48,
        95,
        141,
        250,
        137,
        145,
        77
      ],
      "accounts": [
        {
          "name": "payer",
          "writable": true,
          "signer": true
        },
        {
          "name": "optionsAccount",
          "writable": true
        },
        {
          "name": "systemConfig",
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  115,
                  121,
                  115,
                  116,
                  101,
                  109,
                  95,
                  99,
                  111,
                  110,
                  102,
                  105,
                  103
                ]
              }
            ]
          }
        }
      ],
      "args": [
        {
          "name": "callPremiumRate",
          "type": "u16"
        },
        {
          "name": "putPremiumRate",
          "type": "u16"
        },
        {
          "name": "buyFeeRate",
          "type": "u16"
        },
        {
          "name": "sellFeeRate",
          "type": "u16"
        },
        {
          "name": "earlyCloseTime",
          "type": "u64"
        },
        {
          "name": "minOrderAmount",
          "type": "u64"
        },
        {
          "name": "maxOrderAmount",
          "type": "u64"
        }
      ]
    },
    {
      "name": "updateOptionsActive",
      "discriminator": [
        93,
        42,
        90,
        59,
        86,
        246,
        20,
        82
      ],
      "accounts": [
        {
          "name": "payer",
          "writable": true,
          "signer": true
        },
        {
          "name": "optionsAccount",
          "writable": true
        },
        {
          "name": "systemConfig",
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  115,
                  121,
                  115,
                  116,
                  101,
                  109,
                  95,
                  99,
                  111,
                  110,
                  102,
                  105,
                  103
                ]
              }
            ]
          }
        }
      ],
      "args": [
        {
          "name": "isActive",
          "type": "bool"
        }
      ]
    },
    {
      "name": "withdrawFunds",
      "discriminator": [
        241,
        36,
        29,
        111,
        208,
        31,
        104,
        217
      ],
      "accounts": [
        {
          "name": "payer",
          "writable": true,
          "signer": true
        },
        {
          "name": "vaultAta",
          "writable": true
        },
        {
          "name": "vaultAuthority",
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  118,
                  97,
                  117,
                  108,
                  116,
                  95,
                  97,
                  117,
                  116,
                  104,
                  111,
                  114,
                  105,
                  116,
                  121
                ]
              }
            ]
          }
        },
        {
          "name": "settlementMint"
        },
        {
          "name": "receiver",
          "writable": true
        },
        {
          "name": "systemConfig",
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  115,
                  121,
                  115,
                  116,
                  101,
                  109,
                  95,
                  99,
                  111,
                  110,
                  102,
                  105,
                  103
                ]
              }
            ]
          }
        },
        {
          "name": "tokenProgram"
        },
        {
          "name": "systemProgram",
          "address": "11111111111111111111111111111111"
        }
      ],
      "args": [
        {
          "name": "amount",
          "type": "u64"
        }
      ]
    }
  ],
  "accounts": [
    {
      "name": "options",
      "discriminator": [
        254,
        126,
        48,
        111,
        144,
        193,
        246,
        230
      ]
    },
    {
      "name": "optionsOrder",
      "discriminator": [
        173,
        64,
        212,
        91,
        68,
        126,
        94,
        46
      ]
    },
    {
      "name": "systemConfig",
      "discriminator": [
        218,
        150,
        16,
        126,
        102,
        185,
        75,
        1
      ]
    },
    {
      "name": "userCommission",
      "discriminator": [
        198,
        102,
        98,
        255,
        33,
        212,
        233,
        156
      ]
    }
  ],
  "events": [
    {
      "name": "commissionWithdrawn",
      "discriminator": [
        254,
        232,
        110,
        152,
        180,
        119,
        151,
        159
      ]
    },
    {
      "name": "createOptionsEvent",
      "discriminator": [
        178,
        28,
        200,
        214,
        27,
        158,
        182,
        178
      ]
    },
    {
      "name": "exerciseEvent",
      "discriminator": [
        211,
        30,
        160,
        10,
        13,
        183,
        23,
        129
      ]
    },
    {
      "name": "exerciseEventWithProof",
      "discriminator": [
        114,
        177,
        182,
        202,
        227,
        209,
        56,
        16
      ]
    },
    {
      "name": "freezeOrderEvent",
      "discriminator": [
        31,
        253,
        211,
        50,
        142,
        8,
        23,
        194
      ]
    },
    {
      "name": "orderEvent",
      "discriminator": [
        209,
        51,
        146,
        206,
        88,
        127,
        112,
        69
      ]
    },
    {
      "name": "systemSettingEvent",
      "discriminator": [
        150,
        195,
        222,
        156,
        211,
        140,
        174,
        120
      ]
    },
    {
      "name": "transferEvent",
      "discriminator": [
        100,
        10,
        46,
        113,
        8,
        28,
        179,
        125
      ]
    },
    {
      "name": "updateOptionsActiveEvent",
      "discriminator": [
        156,
        149,
        94,
        205,
        253,
        117,
        116,
        32
      ]
    },
    {
      "name": "updateOptionsEvent",
      "discriminator": [
        216,
        178,
        170,
        159,
        18,
        33,
        77,
        241
      ]
    },
    {
      "name": "withdrawFundsEvent",
      "discriminator": [
        58,
        194,
        121,
        69,
        49,
        139,
        53,
        200
      ]
    }
  ],
  "errors": [
    {
      "code": 6000,
      "name": "invalidNonce",
      "msg": "Invalid nonce"
    },
    {
      "code": 6001,
      "name": "invalidUserWallet",
      "msg": "Invalid user wallet"
    },
    {
      "code": 6002,
      "name": "invalidCommissionAmount",
      "msg": "Invalid commission amount"
    }
  ],
  "types": [
    {
      "name": "commissionWithdrawn",
      "type": {
        "kind": "struct",
        "fields": [
          {
            "name": "userWallet",
            "type": "pubkey"
          },
          {
            "name": "totalWithdrawn",
            "type": "u64"
          },
          {
            "name": "requestId",
            "type": {
              "array": [
                "u8",
                36
              ]
            }
          },
          {
            "name": "commissionAmount",
            "type": "u64"
          },
          {
            "name": "timestamp",
            "type": "u64"
          },
          {
            "name": "nonce",
            "type": "u64"
          }
        ]
      }
    },
    {
      "name": "createOptionsEvent",
      "type": {
        "kind": "struct",
        "fields": [
          {
            "name": "options",
            "type": {
              "defined": {
                "name": "options"
              }
            }
          },
          {
            "name": "timestamp",
            "type": "i64"
          }
        ]
      }
    },
    {
      "name": "exerciseEvent",
      "type": {
        "kind": "struct",
        "fields": [
          {
            "name": "order",
            "type": {
              "defined": {
                "name": "optionsOrder"
              }
            }
          }
        ]
      }
    },
    {
      "name": "exerciseEventWithProof",
      "type": {
        "kind": "struct",
        "fields": [
          {
            "name": "order",
            "type": {
              "defined": {
                "name": "optionsOrder"
              }
            }
          },
          {
            "name": "proof",
            "type": {
              "defined": {
                "name": "signedPriceProof"
              }
            }
          }
        ]
      }
    },
    {
      "name": "freezeOrderEvent",
      "type": {
        "kind": "struct",
        "fields": [
          {
            "name": "orderAccount",
            "type": "pubkey"
          },
          {
            "name": "frozen",
            "type": "bool"
          },
          {
            "name": "timestamp",
            "type": "i64"
          }
        ]
      }
    },
    {
      "name": "options",
      "type": {
        "kind": "struct",
        "fields": [
          {
            "name": "symbol",
            "type": {
              "array": [
                "u8",
                32
              ]
            }
          },
          {
            "name": "productSymbol",
            "type": {
              "array": [
                "u8",
                32
              ]
            }
          },
          {
            "name": "productType",
            "type": {
              "defined": {
                "name": "productType"
              }
            }
          },
          {
            "name": "optionsId",
            "type": "pubkey"
          },
          {
            "name": "seedsInfo",
            "type": "u64"
          },
          {
            "name": "duration",
            "type": "u64"
          },
          {
            "name": "callPremiumRate",
            "type": "u16"
          },
          {
            "name": "putPremiumRate",
            "type": "u16"
          },
          {
            "name": "buyFeeRate",
            "type": "u16"
          },
          {
            "name": "sellFeeRate",
            "type": "u16"
          },
          {
            "name": "minOrderAmount",
            "type": "u64"
          },
          {
            "name": "maxOrderAmount",
            "type": "u64"
          },
          {
            "name": "oracleAccount",
            "type": "pubkey"
          },
          {
            "name": "feedId",
            "type": {
              "array": [
                "u8",
                32
              ]
            }
          },
          {
            "name": "isActive",
            "type": "bool"
          },
          {
            "name": "createdAt",
            "type": "u64"
          },
          {
            "name": "earlyCloseTime",
            "type": "u64"
          }
        ]
      }
    },
    {
      "name": "optionsOrder",
      "type": {
        "kind": "struct",
        "fields": [
          {
            "name": "optionsId",
            "type": "pubkey"
          },
          {
            "name": "seedsInfo",
            "type": "u64"
          },
          {
            "name": "userWallet",
            "type": "pubkey"
          },
          {
            "name": "orderId",
            "type": "pubkey"
          },
          {
            "name": "orderPrice",
            "type": "u64"
          },
          {
            "name": "orderAmount",
            "type": "u64"
          },
          {
            "name": "buyFee",
            "type": "u64"
          },
          {
            "name": "sellFee",
            "type": "u64"
          },
          {
            "name": "buyFeeRate",
            "type": "u16"
          },
          {
            "name": "sellFeeRate",
            "type": "u16"
          },
          {
            "name": "orderType",
            "type": {
              "defined": {
                "name": "orderType"
              }
            }
          },
          {
            "name": "strikePrice",
            "type": "u64"
          },
          {
            "name": "strikePriceTime",
            "type": "u64"
          },
          {
            "name": "premiumRate",
            "type": "u16"
          },
          {
            "name": "createdAt",
            "type": "u64"
          },
          {
            "name": "exerciseTimeEstimate",
            "type": "u64"
          },
          {
            "name": "exerciseTime",
            "type": "u64"
          },
          {
            "name": "earlyCloseTime",
            "type": "u64"
          },
          {
            "name": "isExercise",
            "type": "bool"
          },
          {
            "name": "isProfit",
            "type": "bool"
          },
          {
            "name": "profitAmount",
            "type": "u64"
          },
          {
            "name": "frozen",
            "type": "bool"
          }
        ]
      }
    },
    {
      "name": "orderEvent",
      "type": {
        "kind": "struct",
        "fields": [
          {
            "name": "order",
            "type": {
              "defined": {
                "name": "optionsOrder"
              }
            }
          }
        ]
      }
    },
    {
      "name": "orderType",
      "type": {
        "kind": "enum",
        "variants": [
          {
            "name": "call"
          },
          {
            "name": "put"
          }
        ]
      }
    },
    {
      "name": "productType",
      "type": {
        "kind": "enum",
        "variants": [
          {
            "name": "equity"
          },
          {
            "name": "metal"
          },
          {
            "name": "crypto"
          },
          {
            "name": "cryptoIndex"
          }
        ]
      }
    },
    {
      "name": "signedCommissionProof",
      "type": {
        "kind": "struct",
        "fields": [
          {
            "name": "userWallet",
            "type": "pubkey"
          },
          {
            "name": "requestId",
            "type": {
              "array": [
                "u8",
                36
              ]
            }
          },
          {
            "name": "commissionAmount",
            "type": "u64"
          },
          {
            "name": "timestamp",
            "type": "u64"
          },
          {
            "name": "nonce",
            "type": "u64"
          },
          {
            "name": "signature",
            "type": {
              "array": [
                "u8",
                64
              ]
            }
          }
        ]
      }
    },
    {
      "name": "signedPriceProof",
      "type": {
        "kind": "struct",
        "fields": [
          {
            "name": "price",
            "type": "u64"
          },
          {
            "name": "timestamp",
            "type": "u64"
          },
          {
            "name": "optionsAccount",
            "type": "pubkey"
          },
          {
            "name": "orderAccount",
            "type": "pubkey"
          },
          {
            "name": "signature",
            "type": {
              "array": [
                "u8",
                64
              ]
            }
          }
        ]
      }
    },
    {
      "name": "systemConfig",
      "type": {
        "kind": "struct",
        "fields": [
          {
            "name": "initialize",
            "type": "bool"
          },
          {
            "name": "managerAddress",
            "type": "pubkey"
          },
          {
            "name": "feeAccount",
            "type": "pubkey"
          },
          {
            "name": "priceServerPubkey",
            "type": "pubkey"
          },
          {
            "name": "settlementAsset",
            "type": "pubkey"
          },
          {
            "name": "settlementAssetDecimals",
            "type": "u8"
          },
          {
            "name": "pause",
            "type": "bool"
          }
        ]
      }
    },
    {
      "name": "systemSettingEvent",
      "type": {
        "kind": "struct",
        "fields": [
          {
            "name": "systemConfig",
            "type": {
              "defined": {
                "name": "systemConfig"
              }
            }
          },
          {
            "name": "timestamp",
            "type": "i64"
          }
        ]
      }
    },
    {
      "name": "transferEvent",
      "type": {
        "kind": "struct",
        "fields": [
          {
            "name": "from",
            "type": "pubkey"
          },
          {
            "name": "to",
            "type": "pubkey"
          },
          {
            "name": "mint",
            "type": "pubkey"
          },
          {
            "name": "amount",
            "type": "u64"
          },
          {
            "name": "timestamp",
            "type": "i64"
          }
        ]
      }
    },
    {
      "name": "updateOptionsActiveEvent",
      "type": {
        "kind": "struct",
        "fields": [
          {
            "name": "optionsAccount",
            "type": "pubkey"
          },
          {
            "name": "isActive",
            "type": "bool"
          },
          {
            "name": "timestamp",
            "type": "i64"
          }
        ]
      }
    },
    {
      "name": "updateOptionsEvent",
      "type": {
        "kind": "struct",
        "fields": [
          {
            "name": "options",
            "type": {
              "defined": {
                "name": "options"
              }
            }
          },
          {
            "name": "timestamp",
            "type": "i64"
          }
        ]
      }
    },
    {
      "name": "userCommission",
      "type": {
        "kind": "struct",
        "fields": [
          {
            "name": "userWallet",
            "type": "pubkey"
          },
          {
            "name": "lastNonce",
            "type": "u64"
          },
          {
            "name": "totalWithdrawn",
            "type": "u64"
          }
        ]
      }
    },
    {
      "name": "withdrawFundsEvent",
      "type": {
        "kind": "struct",
        "fields": [
          {
            "name": "amount",
            "type": "u64"
          },
          {
            "name": "timestamp",
            "type": "i64"
          }
        ]
      }
    }
  ]
};
