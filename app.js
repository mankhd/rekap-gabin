const DEFAULT_PRODUCTS = [
  {
    "id": "coklat",
    "name": "Coklat",
    "price": 10000,
    "cost": 7000,
    "stock": 0
  },
  {
    "id": "stroberi",
    "name": "Stroberi",
    "price": 10000,
    "cost": 7000,
    "stock": 0
  },
  {
    "id": "vanila",
    "name": "Vanila",
    "price": 10000,
    "cost": 7000,
    "stock": 0
  },
  {
    "id": "matcha",
    "name": "Matcha",
    "price": 10000,
    "cost": 7000,
    "stock": 0
  },
  {
    "id": "oreo",
    "name": "Oreo",
    "price": 10000,
    "cost": 7000,
    "stock": 0
  },
  {
    "id": "mangga",
    "name": "Mangga",
    "price": 10000,
    "cost": 7000,
    "stock": 0
  },
  {
    "id": "milo",
    "name": "Milo",
    "price": 10000,
    "cost": 7000,
    "stock": 0
  },
  {
    "id": "durian",
    "name": "Durian",
    "price": 13000,
    "cost": 5280,
    "stock": 0
  },
  {
    "id": "blueberry",
    "name": "Blueberry",
    "price": 13000,
    "cost": 7000,
    "stock": 0
  },
  {
    "id": "taro-chocochips",
    "name": "Taro Chocochips",
    "price": 14000,
    "cost": 7000,
    "stock": 2
  },
  {
    "id": "stroberi-matcha",
    "name": "Stroberi Matcha",
    "price": 14000,
    "cost": 7000,
    "stock": 0
  },
  {
    "id": "vanilla-gojiberry",
    "name": "Vanilla Gojiberry",
    "price": 13000,
    "cost": 7000,
    "stock": 0
  },
  {
    "id": "jagung-keju",
    "name": "Jagung Keju",
    "price": 13000,
    "cost": 7000,
    "stock": 0
  },
  {
    "id": "vanilla-keju",
    "name": "Vanilla Keju",
    "price": 13000,
    "cost": 7000,
    "stock": 0
  },
  {
    "id": "vanila-regal-keju",
    "name": "Vanilla Regal",
    "price": 13000,
    "cost": 7000,
    "stock": 0
  },
  {
    "id": "lotus-biscoff",
    "name": "Lotus Biscoff",
    "price": 15000,
    "cost": 7000,
    "stock": 0
  },
  {
    "id": "avocado-oreo",
    "name": "Avocado Oreo",
    "price": 13000,
    "cost": 7000,
    "stock": 0
  },
  {
    "id": "chocomint",
    "name": "Chocomint",
    "price": 13000,
    "cost": 7000,
    "stock": 0
  },
  {
    "id": "bubble-gum",
    "name": "Bubble Gum",
    "price": 13000,
    "cost": 7000,
    "stock": 0
  },
  {
    "id": "salted-caramel",
    "name": "Salted Caramel",
    "price": 13000,
    "cost": 7000,
    "stock": 0
  }
];

const SAMPLE = [
  {
    "date": "2026-09-26",
    "sales": {
      "milo": 0,
      "oreo": 1,
      "coklat": 1,
      "mangga": 0,
      "matcha": 1,
      "vanila": 1,
      "stroberi": 1
    }
  },
  {
    "date": "2026-09-27",
    "sales": {
      "milo": 0,
      "oreo": 2,
      "coklat": 2,
      "mangga": 0,
      "matcha": 1,
      "vanila": 0,
      "stroberi": 2
    }
  },
  {
    "date": "2026-09-28",
    "sales": {
      "milo": 1,
      "oreo": 2,
      "coklat": 1,
      "mangga": 0,
      "matcha": 1,
      "vanila": 0,
      "stroberi": 0
    }
  },
  {
    "date": "2026-09-29",
    "sales": {
      "milo": 3,
      "oreo": 4,
      "coklat": 2,
      "mangga": 1,
      "matcha": 2,
      "vanila": 2,
      "stroberi": 4
    }
  },
  {
    "date": "2026-09-30",
    "sales": {
      "milo": 0,
      "oreo": 4,
      "coklat": 4,
      "mangga": 0,
      "matcha": 0,
      "vanila": 1,
      "stroberi": 3
    }
  },
  {
    "date": "2026-10-01",
    "sales": {
      "milo": 1,
      "oreo": 2,
      "coklat": 2,
      "mangga": 1,
      "matcha": 1,
      "vanila": 2,
      "stroberi": 1
    }
  },
  {
    "date": "2026-10-02",
    "sales": {
      "milo": 0,
      "oreo": 1,
      "coklat": 1,
      "mangga": 0,
      "matcha": 1,
      "vanila": 1,
      "stroberi": 1
    }
  },
  {
    "date": "2026-10-04",
    "sales": {
      "milo": 1,
      "oreo": 1,
      "coklat": 1,
      "mangga": 0,
      "matcha": 1,
      "vanila": 1,
      "stroberi": 1
    }
  },
  {
    "date": "2026-10-05",
    "sales": {
      "milo": 0,
      "oreo": 0,
      "coklat": 1,
      "mangga": 0,
      "matcha": 1,
      "vanila": 0,
      "stroberi": 1
    }
  },
  {
    "date": "2026-10-06",
    "sales": {
      "milo": 1,
      "oreo": 4,
      "coklat": 4,
      "mangga": 0,
      "matcha": 1,
      "vanila": 2,
      "stroberi": 0
    }
  },
  {
    "date": "2026-10-07",
    "sales": {
      "milo": 0,
      "oreo": 1,
      "coklat": 1,
      "mangga": 0,
      "matcha": 1,
      "vanila": 1,
      "stroberi": 1
    }
  },
  {
    "date": "2026-10-08",
    "sales": {
      "milo": 1,
      "oreo": 0,
      "coklat": 0,
      "mangga": 1,
      "matcha": 0,
      "vanila": 1,
      "stroberi": 2
    }
  },
  {
    "date": "2026-10-10",
    "sales": {
      "milo": 0,
      "oreo": 1,
      "coklat": 1,
      "mangga": 1,
      "matcha": 1,
      "vanila": 0,
      "stroberi": 1
    }
  },
  {
    "date": "2026-10-11",
    "sales": {
      "milo": 1,
      "oreo": 2,
      "coklat": 2,
      "mangga": 0,
      "matcha": 2,
      "vanila": 0,
      "stroberi": 3
    }
  },
  {
    "date": "2026-10-12",
    "sales": {
      "milo": 0,
      "oreo": 0,
      "coklat": 0,
      "durian": 0,
      "mangga": 0,
      "matcha": 1,
      "vanila": 0,
      "stroberi": 0,
      "blueberry": 0
    }
  },
  {
    "date": "2026-10-13",
    "sales": {
      "milo": 3,
      "oreo": 4,
      "coklat": 4,
      "durian": 1,
      "mangga": 0,
      "matcha": 2,
      "vanila": 0,
      "stroberi": 3,
      "blueberry": 0,
      "__onlineOrders": [
        {
          "id": "1791910635398",
          "note": "",
          "platform": "GrabFood",
          "received": 21882,
          "createdAt": "2026-10-13T16:57:15.398Z",
          "quantities": {
            "milo": 1,
            "oreo": 0,
            "coklat": 0,
            "durian": 0,
            "mangga": 1,
            "matcha": 1,
            "vanila": 0,
            "stroberi": 1,
            "blueberry": 0
          }
        }
      ]
    }
  },
  {
    "date": "2026-10-14",
    "sales": {
      "milo": 3,
      "oreo": 4,
      "coklat": 4,
      "durian": 1,
      "mangga": 3,
      "matcha": 3,
      "vanila": 0,
      "stroberi": 2,
      "blueberry": 0,
      "__onlineOrders": [
        {
          "id": "1791991435257",
          "note": "",
          "platform": "GoFood",
          "received": 11284,
          "createdAt": "2026-10-14T15:23:55.257Z",
          "quantities": {
            "milo": 0,
            "oreo": 0,
            "coklat": 1,
            "durian": 0,
            "mangga": 0,
            "matcha": 0,
            "vanila": 0,
            "stroberi": 0,
            "blueberry": 0
          }
        },
        {
          "id": "1791995525432",
          "note": "orderan shopee pertama",
          "platform": "ShopeeFood",
          "received": 40612,
          "createdAt": "2026-10-14T16:32:05.432Z",
          "quantities": {
            "milo": 1,
            "oreo": 1,
            "coklat": 1,
            "durian": 0,
            "mangga": 0,
            "matcha": 1,
            "vanila": 0,
            "stroberi": 0,
            "blueberry": 0
          }
        }
      ]
    }
  },
  {
    "date": "2026-10-15",
    "sales": {
      "milo": 0,
      "oreo": 2,
      "coklat": 4,
      "durian": 1,
      "mangga": 3,
      "matcha": 2,
      "vanila": 0,
      "stroberi": 0,
      "blueberry": 0,
      "__onlineOrders": []
    }
  },
  {
    "date": "2026-10-16",
    "sales": {
      "milo": 0,
      "oreo": 3,
      "coklat": 3,
      "durian": 0,
      "mangga": 0,
      "matcha": 0,
      "vanila": 0,
      "stroberi": 0,
      "blueberry": 0,
      "__onlineOrders": [
        {
          "id": "1792130192744",
          "note": "",
          "platform": "ShopeeFood",
          "received": 20235,
          "createdAt": "2026-10-16T05:56:32.744Z",
          "quantities": {
            "milo": 0,
            "oreo": 1,
            "coklat": 1,
            "durian": 0,
            "mangga": 0,
            "matcha": 0,
            "vanila": 0,
            "stroberi": 0,
            "blueberry": 0
          }
        },
        {
          "id": "1792130437499",
          "note": "",
          "platform": "GrabFood",
          "received": 27900,
          "createdAt": "2026-10-16T06:00:37.499Z",
          "quantities": {
            "milo": 0,
            "oreo": 1,
            "coklat": 1,
            "durian": 1,
            "mangga": 0,
            "matcha": 0,
            "vanila": 0,
            "stroberi": 0,
            "blueberry": 0
          }
        },
        {
          "id": "1792130464072",
          "note": "",
          "platform": "GrabFood",
          "received": 18600,
          "createdAt": "2026-10-16T06:01:04.072Z",
          "quantities": {
            "milo": 0,
            "oreo": 2,
            "coklat": 0,
            "durian": 0,
            "mangga": 0,
            "matcha": 0,
            "vanila": 0,
            "stroberi": 0,
            "blueberry": 0
          }
        },
        {
          "id": "1792135990422",
          "note": "",
          "platform": "GrabFood",
          "received": 60500,
          "createdAt": "2026-10-16T07:33:10.422Z",
          "quantities": {
            "milo": 0,
            "oreo": 0,
            "coklat": 2,
            "durian": 1,
            "mangga": 3,
            "matcha": 0,
            "vanila": 0,
            "stroberi": 0,
            "blueberry": 0
          }
        },
        {
          "id": "1792150194895",
          "note": "",
          "platform": "ShopeeFood",
          "received": 20235,
          "createdAt": "2026-10-16T11:29:54.895Z",
          "quantities": {
            "milo": 0,
            "oreo": 0,
            "coklat": 2,
            "durian": 0,
            "mangga": 0,
            "matcha": 0,
            "vanila": 0,
            "stroberi": 0,
            "blueberry": 0
          }
        }
      ]
    }
  },
  {
    "date": "2026-10-17",
    "sales": {
      "__onlineOrders": [
        {
          "id": "1792231049649",
          "note": "",
          "platform": "GrabFood",
          "received": 9920,
          "createdAt": "2026-10-17T09:57:29.651Z",
          "quantities": {
            "milo": 0,
            "oreo": 0,
            "coklat": 0,
            "durian": 0,
            "mangga": 1,
            "matcha": 0,
            "vanila": 0,
            "stroberi": 0,
            "blueberry": 0
          }
        },
        {
          "id": "1792250017222",
          "note": "",
          "platform": "GrabFood",
          "received": 22320,
          "createdAt": "2026-10-17T15:13:37.222Z",
          "quantities": {
            "milo": 0,
            "oreo": 0,
            "coklat": 0,
            "durian": 1,
            "mangga": 1,
            "matcha": 0,
            "vanila": 0,
            "stroberi": 0,
            "blueberry": 0
          }
        }
      ]
    }
  },
  {
    "date": "2026-10-18",
    "sales": {
      "__onlineOrders": [
        {
          "id": "1792310631279",
          "note": "",
          "platform": "GrabFood",
          "received": 22320,
          "createdAt": "2026-10-18T08:03:51.279Z",
          "quantities": {
            "milo": 0,
            "oreo": 0,
            "coklat": 0,
            "durian": 1,
            "mangga": 1,
            "matcha": 0,
            "vanila": 0,
            "stroberi": 0,
            "blueberry": 0
          }
        }
      ]
    }
  },
  {
    "date": "2026-10-19",
    "sales": {
      "milo": 0,
      "oreo": 0,
      "coklat": 0,
      "durian": 3,
      "mangga": 3,
      "matcha": 0,
      "vanila": 0,
      "stroberi": 0,
      "blueberry": 0
    }
  },
  {
    "date": "2026-10-20",
    "sales": {
      "__onlineOrders": [
        {
          "id": "1792505020078",
          "note": "",
          "platform": "GrabFood",
          "received": 18546,
          "createdAt": "2026-10-20T14:03:40.078Z",
          "quantities": {
            "milo": 0,
            "oreo": 0,
            "coklat": 0,
            "durian": 1,
            "mangga": 1,
            "matcha": 0,
            "vanila": 0,
            "stroberi": 0,
            "blueberry": 0
          }
        }
      ]
    }
  },
  {
    "date": "2026-10-21",
    "sales": {
      "__onlineOrders": [
        {
          "id": "1792595079950",
          "note": "",
          "platform": "GrabFood",
          "received": 26842,
          "createdAt": "2026-10-21T15:04:39.950Z",
          "quantities": {
            "milo": 0,
            "oreo": 0,
            "coklat": 2,
            "durian": 1,
            "mangga": 1,
            "matcha": 0,
            "vanila": 0,
            "stroberi": 0,
            "blueberry": 0
          }
        }
      ]
    }
  },
  {
    "date": "2026-10-22",
    "sales": {
      "milo": 3,
      "oreo": 0,
      "coklat": 1,
      "durian": 1,
      "mangga": 0,
      "matcha": 2,
      "vanila": 0,
      "stroberi": 0,
      "blueberry": 0,
      "__onlineOrders": [
        {
          "id": "1792829851141",
          "note": "",
          "platform": "ShopeeFood",
          "received": 20234,
          "createdAt": "2026-10-24T08:17:31.141Z",
          "quantities": {
            "milo": 0,
            "oreo": 0,
            "coklat": 0,
            "durian": 1,
            "mangga": 1,
            "matcha": 0,
            "vanila": 0,
            "stroberi": 0,
            "blueberry": 0
          }
        }
      ]
    }
  },
  {
    "date": "2026-10-24",
    "sales": {
      "milo": 1,
      "oreo": 1,
      "coklat": 1,
      "durian": 1,
      "mangga": 1,
      "matcha": 1,
      "vanila": 1,
      "stroberi": 1,
      "blueberry": 0,
      "jagung-keju": 0,
      "vanilla-keju": 0,
      "lotus-biscoff": 0,
      "__onlineOrders": [
        {
          "id": "1792835301062",
          "note": "",
          "platform": "GoFood",
          "received": 59926,
          "createdAt": "2026-10-24T09:48:21.062Z",
          "quantities": {
            "milo": 3,
            "oreo": 0,
            "coklat": 0,
            "durian": 0,
            "mangga": 0,
            "matcha": 2,
            "vanila": 3,
            "stroberi": 0,
            "blueberry": 0,
            "jagung-keju": 0,
            "vanilla-keju": 0,
            "lotus-biscoff": 0,
            "stroberi-matcha": 0,
            "taro-chocochips": 0,
            "vanila-regal-keju": 0,
            "vanilla-gojiberry": 0
          }
        },
        {
          "id": "1792853644998",
          "note": "",
          "platform": "GoFood",
          "received": 23870,
          "createdAt": "2026-10-24T14:54:04.998Z",
          "quantities": {
            "milo": 0,
            "oreo": 0,
            "coklat": 0,
            "durian": 1,
            "mangga": 1,
            "matcha": 0,
            "vanila": 0,
            "stroberi": 0,
            "blueberry": 0,
            "jagung-keju": 0,
            "vanilla-keju": 0,
            "lotus-biscoff": 0,
            "stroberi-matcha": 0,
            "taro-chocochips": 0,
            "vanila-regal-keju": 0,
            "vanilla-gojiberry": 0
          }
        }
      ],
      "stroberi-matcha": 0,
      "taro-chocochips": 0,
      "vanila-regal-keju": 0,
      "vanilla-gojiberry": 0
    }
  },
  {
    "date": "2026-10-25",
    "sales": {
      "milo": 1,
      "oreo": 9,
      "coklat": 6,
      "durian": 0,
      "mangga": 0,
      "matcha": 7,
      "vanila": 4,
      "stroberi": 4,
      "blueberry": 0,
      "jagung-keju": 0,
      "vanilla-keju": 0,
      "lotus-biscoff": 0,
      "stroberi-matcha": 0,
      "taro-chocochips": 0,
      "vanila-regal-keju": 0,
      "vanilla-gojiberry": 0
    }
  },
  {
    "date": "2026-10-26",
    "sales": {
      "__onlineOrders": [
        {
          "id": "1793084080163",
          "note": "2 order grab",
          "platform": "GrabFood",
          "received": 28012,
          "createdAt": "2026-10-27T06:54:40.163Z",
          "quantities": {
            "milo": 1,
            "oreo": 2,
            "coklat": 1,
            "durian": 0,
            "mangga": 1,
            "matcha": 0,
            "vanila": 1,
            "stroberi": 0,
            "blueberry": 0,
            "jagung-keju": 0,
            "vanilla-keju": 0,
            "lotus-biscoff": 0,
            "stroberi-matcha": 0,
            "taro-chocochips": 0,
            "vanila-regal-keju": 0,
            "vanilla-gojiberry": 0
          }
        },
        {
          "id": "1793084165943",
          "note": "",
          "platform": "ShopeeFood",
          "received": 18346,
          "createdAt": "2026-10-27T06:56:05.943Z",
          "quantities": {
            "milo": 0,
            "oreo": 0,
            "coklat": 0,
            "durian": 1,
            "mangga": 0,
            "matcha": 1,
            "vanila": 0,
            "stroberi": 0,
            "blueberry": 0,
            "jagung-keju": 0,
            "vanilla-keju": 0,
            "lotus-biscoff": 0,
            "stroberi-matcha": 0,
            "taro-chocochips": 0,
            "vanila-regal-keju": 0,
            "vanilla-gojiberry": 0
          }
        }
      ]
    }
  },
  {
    "date": "2026-10-27",
    "sales": {
      "milo": 0,
      "oreo": 1,
      "coklat": 1,
      "durian": 0,
      "mangga": 0,
      "matcha": 3,
      "vanila": 0,
      "stroberi": 0,
      "blueberry": 0,
      "jagung-keju": 0,
      "vanilla-keju": 0,
      "lotus-biscoff": 0,
      "__onlineOrders": [
        {
          "id": "1793084284597",
          "note": "",
          "platform": "GoFood",
          "received": 53777,
          "createdAt": "2026-10-27T06:58:04.597Z",
          "quantities": {
            "milo": 0,
            "oreo": 1,
            "coklat": 1,
            "durian": 1,
            "mangga": 1,
            "matcha": 0,
            "vanila": 0,
            "stroberi": 1,
            "blueberry": 0,
            "jagung-keju": 0,
            "vanilla-keju": 0,
            "lotus-biscoff": 0,
            "stroberi-matcha": 0,
            "taro-chocochips": 0,
            "vanila-regal-keju": 0,
            "vanilla-gojiberry": 0
          }
        },
        {
          "id": "1793114375866",
          "note": "",
          "platform": "ShopeeFood",
          "received": 15703,
          "createdAt": "2026-10-27T15:19:35.866Z",
          "quantities": {
            "milo": 1,
            "oreo": 0,
            "coklat": 0,
            "durian": 0,
            "mangga": 0,
            "matcha": 1,
            "vanila": 0,
            "stroberi": 0,
            "blueberry": 0,
            "jagung-keju": 0,
            "vanilla-keju": 0,
            "lotus-biscoff": 0,
            "stroberi-matcha": 0,
            "taro-chocochips": 0,
            "vanila-regal-keju": 0,
            "vanilla-gojiberry": 0
          }
        }
      ],
      "stroberi-matcha": 0,
      "taro-chocochips": 0,
      "vanila-regal-keju": 0,
      "vanilla-gojiberry": 0
    }
  },
  {
    "date": "2026-10-28",
    "sales": {
      "milo": 1,
      "oreo": 3,
      "coklat": 5,
      "durian": 2,
      "mangga": 2,
      "matcha": 4,
      "vanila": 2,
      "stroberi": 2,
      "blueberry": 1,
      "jagung-keju": 0,
      "vanilla-keju": 0,
      "lotus-biscoff": 0,
      "__onlineOrders": [
        {
          "id": "1793197334750",
          "note": "",
          "platform": "GrabFood",
          "received": 51200,
          "createdAt": "2026-10-28T14:22:14.750Z",
          "quantities": {
            "milo": 1,
            "oreo": 1,
            "coklat": 1,
            "durian": 0,
            "mangga": 0,
            "matcha": 0,
            "vanila": 1,
            "stroberi": 0,
            "blueberry": 0,
            "jagung-keju": 0,
            "vanilla-keju": 0,
            "lotus-biscoff": 0,
            "stroberi-matcha": 0,
            "taro-chocochips": 0,
            "vanila-regal-keju": 0,
            "vanilla-gojiberry": 0
          }
        },
        {
          "id": "1793197460060",
          "note": "",
          "platform": "ShopeeFood",
          "received": 53771,
          "createdAt": "2026-10-28T14:24:20.060Z",
          "quantities": {
            "milo": 1,
            "oreo": 1,
            "coklat": 0,
            "durian": 0,
            "mangga": 3,
            "matcha": 0,
            "vanila": 0,
            "stroberi": 2,
            "blueberry": 0,
            "jagung-keju": 0,
            "vanilla-keju": 0,
            "lotus-biscoff": 0,
            "stroberi-matcha": 0,
            "taro-chocochips": 0,
            "vanila-regal-keju": 0,
            "vanilla-gojiberry": 0
          }
        },
        {
          "id": "1793197523013",
          "note": "",
          "platform": "ShopeeFood",
          "received": 16374,
          "createdAt": "2026-10-28T14:25:23.013Z",
          "quantities": {
            "milo": 0,
            "oreo": 0,
            "coklat": 1,
            "durian": 0,
            "mangga": 0,
            "matcha": 0,
            "vanila": 0,
            "stroberi": 1,
            "blueberry": 0,
            "jagung-keju": 0,
            "vanilla-keju": 0,
            "lotus-biscoff": 0,
            "stroberi-matcha": 0,
            "taro-chocochips": 0,
            "vanila-regal-keju": 0,
            "vanilla-gojiberry": 0
          }
        }
      ],
      "stroberi-matcha": 1,
      "taro-chocochips": 0,
      "vanila-regal-keju": 0,
      "vanilla-gojiberry": 1
    }
  },
  {
    "date": "2026-10-29",
    "sales": {
      "milo": 1,
      "oreo": 1,
      "coklat": 1,
      "durian": 0,
      "mangga": 1,
      "matcha": 1,
      "vanila": 1,
      "stroberi": 1,
      "blueberry": 1,
      "jagung-keju": 0,
      "vanilla-keju": 0,
      "lotus-biscoff": 1,
      "stroberi-matcha": 1,
      "taro-chocochips": 1,
      "vanila-regal-keju": 0,
      "vanilla-gojiberry": 1
    }
  },
  {
    "date": "2026-10-30",
    "sales": {
      "__onlineOrders": [
        {
          "id": "1793376785117",
          "note": "pick up sendiri",
          "platform": "GrabFood",
          "received": 32800,
          "createdAt": "2026-10-30T16:13:05.117Z",
          "quantities": {
            "milo": 0,
            "oreo": 0,
            "coklat": 0,
            "durian": 0,
            "mangga": 0,
            "matcha": 0,
            "vanila": 0,
            "stroberi": 0,
            "blueberry": 0,
            "jagung-keju": 0,
            "vanilla-keju": 0,
            "lotus-biscoff": 0,
            "stroberi-matcha": 1,
            "taro-chocochips": 0,
            "vanila-regal-keju": 0,
            "vanilla-gojiberry": 1
          }
        },
        {
          "id": "1793376820152",
          "note": "",
          "platform": "GrabFood",
          "received": 22940,
          "createdAt": "2026-10-30T16:13:40.152Z",
          "quantities": {
            "milo": 1,
            "oreo": 0,
            "coklat": 0,
            "durian": 0,
            "mangga": 0,
            "matcha": 0,
            "vanila": 1,
            "stroberi": 0,
            "blueberry": 0,
            "jagung-keju": 0,
            "vanilla-keju": 0,
            "lotus-biscoff": 0,
            "stroberi-matcha": 0,
            "taro-chocochips": 0,
            "vanila-regal-keju": 0,
            "vanilla-gojiberry": 0
          }
        },
        {
          "id": "1793376968190",
          "note": "",
          "platform": "ShopeeFood",
          "received": 16229,
          "createdAt": "2026-10-30T16:16:08.190Z",
          "quantities": {
            "milo": 1,
            "oreo": 1,
            "coklat": 0,
            "durian": 0,
            "mangga": 0,
            "matcha": 0,
            "vanila": 0,
            "stroberi": 0,
            "blueberry": 0,
            "jagung-keju": 0,
            "vanilla-keju": 0,
            "lotus-biscoff": 0,
            "stroberi-matcha": 0,
            "taro-chocochips": 0,
            "vanila-regal-keju": 0,
            "vanilla-gojiberry": 0
          }
        },
        {
          "id": "1793377001462",
          "note": "",
          "platform": "ShopeeFood",
          "received": 22844,
          "createdAt": "2026-10-30T16:16:41.462Z",
          "quantities": {
            "milo": 0,
            "oreo": 0,
            "coklat": 0,
            "durian": 0,
            "mangga": 0,
            "matcha": 1,
            "vanila": 0,
            "stroberi": 1,
            "blueberry": 0,
            "jagung-keju": 0,
            "vanilla-keju": 0,
            "lotus-biscoff": 0,
            "stroberi-matcha": 0,
            "taro-chocochips": 0,
            "vanila-regal-keju": 0,
            "vanilla-gojiberry": 0
          }
        },
        {
          "id": "1793377052491",
          "note": "",
          "platform": "ShopeeFood",
          "received": 16519,
          "createdAt": "2026-10-30T16:17:32.491Z",
          "quantities": {
            "milo": 0,
            "oreo": 0,
            "coklat": 2,
            "durian": 0,
            "mangga": 0,
            "matcha": 0,
            "vanila": 0,
            "stroberi": 0,
            "blueberry": 0,
            "jagung-keju": 0,
            "vanilla-keju": 0,
            "lotus-biscoff": 0,
            "stroberi-matcha": 0,
            "taro-chocochips": 0,
            "vanila-regal-keju": 0,
            "vanilla-gojiberry": 0
          }
        },
        {
          "id": "1793377160035",
          "note": "",
          "platform": "ShopeeFood",
          "received": 39526,
          "createdAt": "2026-10-30T16:19:20.035Z",
          "quantities": {
            "milo": 0,
            "oreo": 1,
            "coklat": 2,
            "durian": 0,
            "mangga": 1,
            "matcha": 0,
            "vanila": 1,
            "stroberi": 0,
            "blueberry": 0,
            "jagung-keju": 0,
            "vanilla-keju": 0,
            "lotus-biscoff": 0,
            "stroberi-matcha": 0,
            "taro-chocochips": 0,
            "vanila-regal-keju": 0,
            "vanilla-gojiberry": 0
          }
        }
      ]
    }
  },
  {
    "date": "2026-10-31",
    "sales": {
      "milo": 1,
      "oreo": 1,
      "coklat": 1,
      "durian": 1,
      "mangga": 0,
      "matcha": 1,
      "vanila": 0,
      "stroberi": 1,
      "blueberry": 0,
      "jagung-keju": 0,
      "vanilla-keju": 2,
      "lotus-biscoff": 2,
      "__onlineOrders": [
        {
          "id": "1793435397919",
          "note": "",
          "platform": "GrabFood",
          "received": 52080,
          "createdAt": "2026-10-31T08:29:57.919Z",
          "quantities": {
            "milo": 0,
            "oreo": 1,
            "coklat": 1,
            "durian": 0,
            "mangga": 1,
            "matcha": 0,
            "vanila": 0,
            "stroberi": 1,
            "blueberry": 0,
            "jagung-keju": 0,
            "vanilla-keju": 0,
            "lotus-biscoff": 0,
            "stroberi-matcha": 0,
            "taro-chocochips": 0,
            "vanila-regal-keju": 0,
            "vanilla-gojiberry": 1
          }
        }
      ],
      "stroberi-matcha": 0,
      "taro-chocochips": 0,
      "vanila-regal-keju": 0,
      "vanilla-gojiberry": 0
    }
  },
  {
    "date": "2026-11-01",
    "sales": {
      "__onlineOrders": [
        {
          "id": "1793608227894",
          "note": "",
          "platform": "ShopeeFood",
          "received": 24923,
          "createdAt": "2026-11-02T08:30:27.894Z",
          "quantities": {
            "milo": 0,
            "oreo": 1,
            "coklat": 1,
            "durian": 0,
            "mangga": 0,
            "matcha": 0,
            "vanila": 1,
            "stroberi": 0,
            "blueberry": 0,
            "jagung-keju": 0,
            "vanilla-keju": 0,
            "lotus-biscoff": 0,
            "stroberi-matcha": 0,
            "taro-chocochips": 0,
            "vanila-regal-keju": 0,
            "vanilla-gojiberry": 0
          }
        },
        {
          "id": "1793608251654",
          "note": "",
          "platform": "ShopeeFood",
          "received": 24923,
          "createdAt": "2026-11-02T08:30:51.654Z",
          "quantities": {
            "milo": 1,
            "oreo": 0,
            "coklat": 1,
            "durian": 0,
            "mangga": 0,
            "matcha": 0,
            "vanila": 0,
            "stroberi": 1,
            "blueberry": 0,
            "jagung-keju": 0,
            "vanilla-keju": 0,
            "lotus-biscoff": 0,
            "stroberi-matcha": 0,
            "taro-chocochips": 0,
            "vanila-regal-keju": 0,
            "vanilla-gojiberry": 0
          }
        },
        {
          "id": "1793608266846",
          "note": "",
          "platform": "ShopeeFood",
          "received": 8404,
          "createdAt": "2026-11-02T08:31:06.846Z",
          "quantities": {
            "milo": 0,
            "oreo": 0,
            "coklat": 0,
            "durian": 0,
            "mangga": 0,
            "matcha": 0,
            "vanila": 0,
            "stroberi": 1,
            "blueberry": 0,
            "jagung-keju": 0,
            "vanilla-keju": 0,
            "lotus-biscoff": 0,
            "stroberi-matcha": 0,
            "taro-chocochips": 0,
            "vanila-regal-keju": 0,
            "vanilla-gojiberry": 0
          }
        },
        {
          "id": "1793608285198",
          "note": "",
          "platform": "ShopeeFood",
          "received": 16519,
          "createdAt": "2026-11-02T08:31:25.198Z",
          "quantities": {
            "milo": 0,
            "oreo": 1,
            "coklat": 0,
            "durian": 0,
            "mangga": 0,
            "matcha": 1,
            "vanila": 0,
            "stroberi": 0,
            "blueberry": 0,
            "jagung-keju": 0,
            "vanilla-keju": 0,
            "lotus-biscoff": 0,
            "stroberi-matcha": 0,
            "taro-chocochips": 0,
            "vanila-regal-keju": 0,
            "vanilla-gojiberry": 0
          }
        },
        {
          "id": "1793608622183",
          "note": "",
          "platform": "GoFood",
          "received": 11678,
          "createdAt": "2026-11-02T08:37:02.183Z",
          "quantities": {
            "milo": 0,
            "oreo": 0,
            "coklat": 0,
            "durian": 0,
            "mangga": 0,
            "matcha": 0,
            "vanila": 0,
            "stroberi": 1,
            "blueberry": 0,
            "jagung-keju": 0,
            "vanilla-keju": 0,
            "lotus-biscoff": 0,
            "stroberi-matcha": 0,
            "taro-chocochips": 0,
            "vanila-regal-keju": 0,
            "vanilla-gojiberry": 0
          }
        },
        {
          "id": "1793608760612",
          "note": "",
          "platform": "GoFood",
          "received": 25369,
          "createdAt": "2026-11-02T08:39:20.612Z",
          "quantities": {
            "milo": 0,
            "oreo": 1,
            "coklat": 0,
            "durian": 0,
            "mangga": 0,
            "matcha": 0,
            "vanila": 1,
            "stroberi": 0,
            "blueberry": 0,
            "jagung-keju": 0,
            "vanilla-keju": 0,
            "lotus-biscoff": 0,
            "stroberi-matcha": 0,
            "taro-chocochips": 0,
            "vanila-regal-keju": 0,
            "vanilla-gojiberry": 0
          }
        },
        {
          "id": "1793608923491",
          "note": "",
          "platform": "GoFood",
          "received": 39680,
          "createdAt": "2026-11-02T08:42:03.491Z",
          "quantities": {
            "milo": 1,
            "oreo": 1,
            "coklat": 0,
            "durian": 0,
            "mangga": 0,
            "matcha": 1,
            "vanila": 0,
            "stroberi": 1,
            "blueberry": 0,
            "jagung-keju": 0,
            "vanilla-keju": 0,
            "lotus-biscoff": 0,
            "stroberi-matcha": 0,
            "taro-chocochips": 0,
            "vanila-regal-keju": 0,
            "vanilla-gojiberry": 0
          }
        }
      ]
    }
  },
  {
    "date": "2026-11-02",
    "sales": {
      "__onlineOrders": [
        {
          "id": "1793682617389",
          "note": "",
          "platform": "ShopeeFood",
          "received": 77912,
          "createdAt": "2026-11-03T05:10:17.389Z",
          "quantities": {
            "milo": 0,
            "oreo": 1,
            "coklat": 3,
            "durian": 1,
            "mangga": 1,
            "matcha": 0,
            "vanila": 1,
            "stroberi": 1,
            "blueberry": 0,
            "jagung-keju": 0,
            "vanilla-keju": 0,
            "lotus-biscoff": 0,
            "stroberi-matcha": 0,
            "taro-chocochips": 1,
            "vanila-regal-keju": 0,
            "vanilla-gojiberry": 0
          }
        },
        {
          "id": "1793682650724",
          "note": "",
          "platform": "ShopeeFood",
          "received": 23705,
          "createdAt": "2026-11-03T05:10:50.724Z",
          "quantities": {
            "milo": 0,
            "oreo": 0,
            "coklat": 0,
            "durian": 0,
            "mangga": 0,
            "matcha": 0,
            "vanila": 0,
            "stroberi": 0,
            "blueberry": 1,
            "jagung-keju": 0,
            "vanilla-keju": 0,
            "lotus-biscoff": 0,
            "stroberi-matcha": 0,
            "taro-chocochips": 0,
            "vanila-regal-keju": 0,
            "vanilla-gojiberry": 1
          }
        },
        {
          "id": "1793682684537",
          "note": "",
          "platform": "ShopeeFood",
          "received": 8404,
          "createdAt": "2026-11-03T05:11:24.537Z",
          "quantities": {
            "milo": 0,
            "oreo": 0,
            "coklat": 1,
            "durian": 0,
            "mangga": 0,
            "matcha": 0,
            "vanila": 0,
            "stroberi": 0,
            "blueberry": 0,
            "jagung-keju": 0,
            "vanilla-keju": 0,
            "lotus-biscoff": 0,
            "stroberi-matcha": 0,
            "taro-chocochips": 0,
            "vanila-regal-keju": 0,
            "vanilla-gojiberry": 0
          }
        },
        {
          "id": "1793682723014",
          "note": "",
          "platform": "ShopeeFood",
          "received": 24778,
          "createdAt": "2026-11-03T05:12:03.014Z",
          "quantities": {
            "milo": 1,
            "oreo": 2,
            "coklat": 0,
            "durian": 0,
            "mangga": 0,
            "matcha": 0,
            "vanila": 0,
            "stroberi": 0,
            "blueberry": 0,
            "jagung-keju": 0,
            "vanilla-keju": 0,
            "lotus-biscoff": 0,
            "stroberi-matcha": 0,
            "taro-chocochips": 0,
            "vanila-regal-keju": 0,
            "vanilla-gojiberry": 0
          }
        }
      ]
    }
  },
  {
    "date": "2026-11-03",
    "sales": {
      "milo": 0,
      "oreo": 0,
      "coklat": 0,
      "durian": 1,
      "mangga": 0,
      "matcha": 0,
      "vanila": 0,
      "stroberi": 1,
      "blueberry": 0,
      "jagung-keju": 0,
      "avocado-oreo": 0,
      "vanilla-keju": 1,
      "lotus-biscoff": 1,
      "__onlineOrders": [
        {
          "id": "1793716157125",
          "note": "",
          "platform": "GoFood",
          "received": 27886,
          "createdAt": "2026-11-03T14:29:17.125Z",
          "quantities": {
            "milo": 0,
            "oreo": 1,
            "coklat": 0,
            "durian": 0,
            "mangga": 0,
            "matcha": 0,
            "vanila": 0,
            "stroberi": 0,
            "blueberry": 0,
            "jagung-keju": 0,
            "avocado-oreo": 1,
            "vanilla-keju": 0,
            "lotus-biscoff": 0,
            "stroberi-matcha": 0,
            "taro-chocochips": 0,
            "vanila-regal-keju": 0,
            "vanilla-gojiberry": 0
          }
        },
        {
          "id": "1793716309186",
          "note": "minta ucapan cinta",
          "platform": "GrabFood",
          "received": 23560,
          "createdAt": "2026-11-03T14:31:49.186Z",
          "quantities": {
            "milo": 0,
            "oreo": 0,
            "coklat": 0,
            "durian": 0,
            "mangga": 1,
            "matcha": 0,
            "vanila": 0,
            "stroberi": 0,
            "blueberry": 0,
            "jagung-keju": 0,
            "avocado-oreo": 0,
            "vanilla-keju": 0,
            "lotus-biscoff": 1,
            "stroberi-matcha": 0,
            "taro-chocochips": 0,
            "vanila-regal-keju": 0,
            "vanilla-gojiberry": 0
          }
        },
        {
          "id": "1793716423596",
          "note": "",
          "platform": "ShopeeFood",
          "received": 16519,
          "createdAt": "2026-11-03T14:33:43.596Z",
          "quantities": {
            "milo": 0,
            "oreo": 1,
            "coklat": 0,
            "durian": 0,
            "mangga": 0,
            "matcha": 1,
            "vanila": 0,
            "stroberi": 0,
            "blueberry": 0,
            "jagung-keju": 0,
            "avocado-oreo": 0,
            "vanilla-keju": 0,
            "lotus-biscoff": 0,
            "stroberi-matcha": 0,
            "taro-chocochips": 0,
            "vanila-regal-keju": 0,
            "vanilla-gojiberry": 0
          }
        },
        {
          "id": "1793716437735",
          "note": "",
          "platform": "ShopeeFood",
          "received": 17099,
          "createdAt": "2026-11-03T14:33:57.735Z",
          "quantities": {
            "milo": 0,
            "oreo": 1,
            "coklat": 1,
            "durian": 0,
            "mangga": 0,
            "matcha": 0,
            "vanila": 0,
            "stroberi": 0,
            "blueberry": 0,
            "jagung-keju": 0,
            "avocado-oreo": 0,
            "vanilla-keju": 0,
            "lotus-biscoff": 0,
            "stroberi-matcha": 0,
            "taro-chocochips": 0,
            "vanila-regal-keju": 0,
            "vanilla-gojiberry": 0
          }
        },
        {
          "id": "1793716451232",
          "note": "",
          "platform": "ShopeeFood",
          "received": 19288,
          "createdAt": "2026-11-03T14:34:11.232Z",
          "quantities": {
            "milo": 0,
            "oreo": 0,
            "coklat": 0,
            "durian": 0,
            "mangga": 0,
            "matcha": 1,
            "vanila": 0,
            "stroberi": 1,
            "blueberry": 0,
            "jagung-keju": 0,
            "avocado-oreo": 0,
            "vanilla-keju": 0,
            "lotus-biscoff": 0,
            "stroberi-matcha": 0,
            "taro-chocochips": 0,
            "vanila-regal-keju": 0,
            "vanilla-gojiberry": 0
          }
        },
        {
          "id": "1793716478556",
          "note": "",
          "platform": "ShopeeFood",
          "received": 47663,
          "createdAt": "2026-11-03T14:34:38.556Z",
          "quantities": {
            "milo": 0,
            "oreo": 0,
            "coklat": 3,
            "durian": 0,
            "mangga": 0,
            "matcha": 1,
            "vanila": 2,
            "stroberi": 0,
            "blueberry": 0,
            "jagung-keju": 0,
            "avocado-oreo": 0,
            "vanilla-keju": 0,
            "lotus-biscoff": 0,
            "stroberi-matcha": 0,
            "taro-chocochips": 0,
            "vanila-regal-keju": 0,
            "vanilla-gojiberry": 0
          }
        },
        {
          "id": "1793716498669",
          "note": "",
          "platform": "ShopeeFood",
          "received": 29941,
          "createdAt": "2026-11-03T14:34:58.669Z",
          "quantities": {
            "milo": 0,
            "oreo": 0,
            "coklat": 2,
            "durian": 0,
            "mangga": 0,
            "matcha": 0,
            "vanila": 0,
            "stroberi": 1,
            "blueberry": 0,
            "jagung-keju": 0,
            "avocado-oreo": 0,
            "vanilla-keju": 0,
            "lotus-biscoff": 0,
            "stroberi-matcha": 0,
            "taro-chocochips": 0,
            "vanila-regal-keju": 0,
            "vanilla-gojiberry": 0
          }
        },
        {
          "id": "1793716519941",
          "note": "",
          "platform": "ShopeeFood",
          "received": 8403,
          "createdAt": "2026-11-03T14:35:19.941Z",
          "quantities": {
            "milo": 0,
            "oreo": 1,
            "coklat": 0,
            "durian": 0,
            "mangga": 0,
            "matcha": 0,
            "vanila": 0,
            "stroberi": 0,
            "blueberry": 0,
            "jagung-keju": 0,
            "avocado-oreo": 0,
            "vanilla-keju": 0,
            "lotus-biscoff": 0,
            "stroberi-matcha": 0,
            "taro-chocochips": 0,
            "vanila-regal-keju": 0,
            "vanilla-gojiberry": 0
          }
        },
        {
          "id": "1793716557217",
          "note": "",
          "platform": "ShopeeFood",
          "received": 28642,
          "createdAt": "2026-11-03T14:35:57.217Z",
          "quantities": {
            "milo": 0,
            "oreo": 1,
            "coklat": 0,
            "durian": 0,
            "mangga": 0,
            "matcha": 0,
            "vanila": 0,
            "stroberi": 0,
            "blueberry": 0,
            "jagung-keju": 0,
            "avocado-oreo": 0,
            "vanilla-keju": 1,
            "lotus-biscoff": 1,
            "stroberi-matcha": 0,
            "taro-chocochips": 0,
            "vanila-regal-keju": 0,
            "vanilla-gojiberry": 0
          }
        },
        {
          "id": "1793716612946",
          "note": "",
          "platform": "ShopeeFood",
          "received": 16954,
          "createdAt": "2026-11-03T14:36:52.946Z",
          "quantities": {
            "milo": 1,
            "oreo": 0,
            "coklat": 0,
            "durian": 0,
            "mangga": 0,
            "matcha": 0,
            "vanila": 1,
            "stroberi": 0,
            "blueberry": 0,
            "jagung-keju": 0,
            "avocado-oreo": 0,
            "vanilla-keju": 0,
            "lotus-biscoff": 0,
            "stroberi-matcha": 0,
            "taro-chocochips": 0,
            "vanila-regal-keju": 0,
            "vanilla-gojiberry": 0
          }
        },
        {
          "id": "1793716633614",
          "note": "",
          "platform": "ShopeeFood",
          "received": 7824,
          "createdAt": "2026-11-03T14:37:13.614Z",
          "quantities": {
            "milo": 0,
            "oreo": 1,
            "coklat": 0,
            "durian": 0,
            "mangga": 0,
            "matcha": 0,
            "vanila": 0,
            "stroberi": 0,
            "blueberry": 0,
            "jagung-keju": 0,
            "avocado-oreo": 0,
            "vanilla-keju": 0,
            "lotus-biscoff": 0,
            "stroberi-matcha": 0,
            "taro-chocochips": 0,
            "vanila-regal-keju": 0,
            "vanilla-gojiberry": 0
          }
        }
      ],
      "stroberi-matcha": 0,
      "taro-chocochips": 0,
      "vanila-regal-keju": 0,
      "vanilla-gojiberry": 0
    }
  },
  {
    "date": "2026-11-04",
    "sales": {
      "__onlineOrders": [
        {
          "id": "1793890395122",
          "note": "",
          "platform": "GoFood",
          "received": 66757,
          "createdAt": "2026-11-05T14:53:15.122Z",
          "quantities": {
            "milo": 0,
            "oreo": 0,
            "coklat": 0,
            "durian": 1,
            "mangga": 0,
            "matcha": 1,
            "vanila": 0,
            "stroberi": 1,
            "blueberry": 0,
            "jagung-keju": 0,
            "avocado-oreo": 1,
            "vanilla-keju": 1,
            "lotus-biscoff": 0,
            "stroberi-matcha": 0,
            "taro-chocochips": 0,
            "vanila-regal-keju": 0,
            "vanilla-gojiberry": 0
          }
        },
        {
          "id": "1793890480123",
          "note": "",
          "platform": "GoFood",
          "received": 81356,
          "createdAt": "2026-11-05T14:54:40.123Z",
          "quantities": {
            "milo": 0,
            "oreo": 1,
            "coklat": 1,
            "durian": 0,
            "mangga": 0,
            "matcha": 0,
            "vanila": 0,
            "stroberi": 1,
            "blueberry": 1,
            "jagung-keju": 0,
            "avocado-oreo": 0,
            "vanilla-keju": 1,
            "lotus-biscoff": 0,
            "stroberi-matcha": 1,
            "taro-chocochips": 0,
            "vanila-regal-keju": 0,
            "vanilla-gojiberry": 1
          }
        },
        {
          "id": "1793890602660",
          "note": "",
          "platform": "ShopeeFood",
          "received": 16954,
          "createdAt": "2026-11-05T14:56:42.660Z",
          "quantities": {
            "milo": 1,
            "oreo": 1,
            "coklat": 0,
            "durian": 0,
            "mangga": 0,
            "matcha": 0,
            "vanila": 0,
            "stroberi": 0,
            "blueberry": 0,
            "jagung-keju": 0,
            "avocado-oreo": 0,
            "vanilla-keju": 0,
            "lotus-biscoff": 0,
            "stroberi-matcha": 0,
            "taro-chocochips": 0,
            "vanila-regal-keju": 0,
            "vanilla-gojiberry": 0
          }
        },
        {
          "id": "1793890626489",
          "note": "",
          "platform": "ShopeeFood",
          "received": 58124,
          "createdAt": "2026-11-05T14:57:06.489Z",
          "quantities": {
            "milo": 0,
            "oreo": 2,
            "coklat": 0,
            "durian": 0,
            "mangga": 0,
            "matcha": 0,
            "vanila": 0,
            "stroberi": 0,
            "blueberry": 0,
            "jagung-keju": 0,
            "avocado-oreo": 1,
            "vanilla-keju": 0,
            "lotus-biscoff": 3,
            "stroberi-matcha": 0,
            "taro-chocochips": 0,
            "vanila-regal-keju": 0,
            "vanilla-gojiberry": 0
          }
        },
        {
          "id": "1793890699789",
          "note": "",
          "platform": "ShopeeFood",
          "received": 14579,
          "createdAt": "2026-11-05T14:58:19.789Z",
          "quantities": {
            "milo": 0,
            "oreo": 0,
            "coklat": 0,
            "durian": 0,
            "mangga": 0,
            "matcha": 0,
            "vanila": 0,
            "stroberi": 0,
            "blueberry": 0,
            "jagung-keju": 0,
            "avocado-oreo": 0,
            "vanilla-keju": 0,
            "lotus-biscoff": 1,
            "stroberi-matcha": 0,
            "taro-chocochips": 0,
            "vanila-regal-keju": 0,
            "vanilla-gojiberry": 0
          }
        },
        {
          "id": "1793890732282",
          "note": "",
          "platform": "ShopeeFood",
          "received": 58067,
          "createdAt": "2026-11-05T14:58:52.282Z",
          "quantities": {
            "milo": 0,
            "oreo": 1,
            "coklat": 0,
            "durian": 2,
            "mangga": 0,
            "matcha": 0,
            "vanila": 0,
            "stroberi": 0,
            "blueberry": 0,
            "jagung-keju": 0,
            "avocado-oreo": 0,
            "vanilla-keju": 1,
            "lotus-biscoff": 1,
            "stroberi-matcha": 0,
            "taro-chocochips": 0,
            "vanila-regal-keju": 0,
            "vanilla-gojiberry": 1
          }
        },
        {
          "id": "1793890781478",
          "note": "",
          "platform": "ShopeeFood",
          "received": 26729,
          "createdAt": "2026-11-05T14:59:41.478Z",
          "quantities": {
            "milo": 0,
            "oreo": 1,
            "coklat": 1,
            "durian": 0,
            "mangga": 0,
            "matcha": 0,
            "vanila": 0,
            "stroberi": 0,
            "blueberry": 0,
            "jagung-keju": 0,
            "avocado-oreo": 0,
            "vanilla-keju": 0,
            "lotus-biscoff": 1,
            "stroberi-matcha": 0,
            "taro-chocochips": 0,
            "vanila-regal-keju": 0,
            "vanilla-gojiberry": 0
          }
        },
        {
          "id": "1793890798250",
          "note": "",
          "platform": "ShopeeFood",
          "received": 19925,
          "createdAt": "2026-11-05T14:59:58.250Z",
          "quantities": {
            "milo": 0,
            "oreo": 0,
            "coklat": 1,
            "durian": 0,
            "mangga": 0,
            "matcha": 0,
            "vanila": 0,
            "stroberi": 0,
            "blueberry": 0,
            "jagung-keju": 0,
            "avocado-oreo": 0,
            "vanilla-keju": 0,
            "lotus-biscoff": 1,
            "stroberi-matcha": 0,
            "taro-chocochips": 0,
            "vanila-regal-keju": 0,
            "vanilla-gojiberry": 0
          }
        }
      ]
    }
  },
  {
    "date": "2026-11-05",
    "sales": {
      "__onlineOrders": [
        {
          "id": "1793891012769",
          "note": "",
          "platform": "GrabFood",
          "received": 14500,
          "createdAt": "2026-11-05T15:03:32.769Z",
          "quantities": {
            "milo": 0,
            "oreo": 0,
            "coklat": 2,
            "durian": 0,
            "mangga": 0,
            "matcha": 0,
            "vanila": 0,
            "stroberi": 0,
            "blueberry": 0,
            "jagung-keju": 0,
            "avocado-oreo": 0,
            "vanilla-keju": 0,
            "lotus-biscoff": 0,
            "stroberi-matcha": 0,
            "taro-chocochips": 0,
            "vanila-regal-keju": 0,
            "vanilla-gojiberry": 0
          }
        },
        {
          "id": "1793891118541",
          "note": "",
          "platform": "ShopeeFood",
          "received": 47373,
          "createdAt": "2026-11-05T15:05:18.541Z",
          "quantities": {
            "milo": 1,
            "oreo": 1,
            "coklat": 2,
            "durian": 0,
            "mangga": 0,
            "matcha": 0,
            "vanila": 0,
            "stroberi": 2,
            "blueberry": 0,
            "jagung-keju": 0,
            "avocado-oreo": 0,
            "vanilla-keju": 0,
            "lotus-biscoff": 0,
            "stroberi-matcha": 0,
            "taro-chocochips": 0,
            "vanila-regal-keju": 0,
            "vanilla-gojiberry": 0
          }
        },
        {
          "id": "1793891136870",
          "note": "",
          "platform": "ShopeeFood",
          "received": 16229,
          "createdAt": "2026-11-05T15:05:36.870Z",
          "quantities": {
            "milo": 1,
            "oreo": 0,
            "coklat": 1,
            "durian": 0,
            "mangga": 0,
            "matcha": 0,
            "vanila": 0,
            "stroberi": 0,
            "blueberry": 0,
            "jagung-keju": 0,
            "avocado-oreo": 0,
            "vanilla-keju": 0,
            "lotus-biscoff": 0,
            "stroberi-matcha": 0,
            "taro-chocochips": 0,
            "vanila-regal-keju": 0,
            "vanilla-gojiberry": 0
          }
        },
        {
          "id": "1793891233812",
          "note": "",
          "platform": "ShopeeFood",
          "received": 24633,
          "createdAt": "2026-11-05T15:07:13.812Z",
          "quantities": {
            "milo": 1,
            "oreo": 1,
            "coklat": 1,
            "durian": 0,
            "mangga": 0,
            "matcha": 0,
            "vanila": 0,
            "stroberi": 0,
            "blueberry": 0,
            "jagung-keju": 0,
            "avocado-oreo": 0,
            "vanilla-keju": 0,
            "lotus-biscoff": 0,
            "stroberi-matcha": 0,
            "taro-chocochips": 0,
            "vanila-regal-keju": 0,
            "vanilla-gojiberry": 0
          }
        },
        {
          "id": "1793891332144",
          "note": "",
          "platform": "ShopeeFood",
          "received": 36401,
          "createdAt": "2026-11-05T15:08:52.144Z",
          "quantities": {
            "milo": 0,
            "oreo": 0,
            "coklat": 1,
            "durian": 0,
            "mangga": 0,
            "matcha": 1,
            "vanila": 0,
            "stroberi": 0,
            "blueberry": 0,
            "jagung-keju": 0,
            "avocado-oreo": 0,
            "vanilla-keju": 0,
            "lotus-biscoff": 1,
            "stroberi-matcha": 1,
            "taro-chocochips": 0,
            "vanila-regal-keju": 0,
            "vanilla-gojiberry": 0
          }
        },
        {
          "id": "1793891389872",
          "note": "",
          "platform": "ShopeeFood",
          "received": 62466,
          "createdAt": "2026-11-05T15:09:49.872Z",
          "quantities": {
            "milo": 1,
            "oreo": 2,
            "coklat": 1,
            "durian": 0,
            "mangga": 0,
            "matcha": 0,
            "vanila": 0,
            "stroberi": 0,
            "blueberry": 0,
            "jagung-keju": 0,
            "avocado-oreo": 2,
            "vanilla-keju": 0,
            "lotus-biscoff": 0,
            "stroberi-matcha": 1,
            "taro-chocochips": 0,
            "vanila-regal-keju": 0,
            "vanilla-gojiberry": 0
          }
        },
        {
          "id": "1793891444361",
          "note": "",
          "platform": "ShopeeFood",
          "received": 118681,
          "createdAt": "2026-11-05T15:10:44.361Z",
          "quantities": {
            "milo": 1,
            "oreo": 0,
            "coklat": 2,
            "durian": 3,
            "mangga": 2,
            "matcha": 0,
            "vanila": 0,
            "stroberi": 2,
            "blueberry": 1,
            "jagung-keju": 0,
            "avocado-oreo": 0,
            "vanilla-keju": 0,
            "lotus-biscoff": 0,
            "stroberi-matcha": 0,
            "taro-chocochips": 2,
            "vanila-regal-keju": 0,
            "vanilla-gojiberry": 0
          }
        },
        {
          "id": "1793891501803",
          "note": "avocado gd, ganti taro",
          "platform": "ShopeeFood",
          "received": 53806,
          "createdAt": "2026-11-05T15:11:41.803Z",
          "quantities": {
            "milo": 0,
            "oreo": 0,
            "coklat": 1,
            "durian": 0,
            "mangga": 1,
            "matcha": 0,
            "vanila": 0,
            "stroberi": 1,
            "blueberry": 0,
            "jagung-keju": 0,
            "avocado-oreo": 0,
            "vanilla-keju": 0,
            "lotus-biscoff": 1,
            "stroberi-matcha": 0,
            "taro-chocochips": 1,
            "vanila-regal-keju": 0,
            "vanilla-gojiberry": 1
          }
        }
      ]
    }
  },
  {
    "date": "2026-11-06",
    "sales": {
      "milo": 0,
      "oreo": 1,
      "coklat": 1,
      "durian": 0,
      "mangga": 0,
      "matcha": 1,
      "vanila": 1,
      "stroberi": 0,
      "blueberry": 0,
      "jagung-keju": 0,
      "avocado-oreo": 0,
      "vanilla-keju": 0,
      "lotus-biscoff": 0,
      "__onlineOrders": [
        {
          "id": "1793987217200",
          "note": "",
          "platform": "GrabFood",
          "received": 48360,
          "createdAt": "2026-11-06T17:46:57.200Z",
          "quantities": {
            "milo": 0,
            "oreo": 1,
            "coklat": 0,
            "durian": 0,
            "mangga": 0,
            "matcha": 0,
            "vanila": 0,
            "stroberi": 0,
            "blueberry": 0,
            "jagung-keju": 0,
            "avocado-oreo": 0,
            "vanilla-keju": 1,
            "lotus-biscoff": 1,
            "stroberi-matcha": 0,
            "taro-chocochips": 0,
            "vanila-regal-keju": 1,
            "vanilla-gojiberry": 0
          }
        },
        {
          "id": "1793987233416",
          "note": "",
          "platform": "GrabFood",
          "received": 23560,
          "createdAt": "2026-11-06T17:47:13.416Z",
          "quantities": {
            "milo": 0,
            "oreo": 1,
            "coklat": 0,
            "durian": 0,
            "mangga": 0,
            "matcha": 0,
            "vanila": 0,
            "stroberi": 0,
            "blueberry": 0,
            "jagung-keju": 0,
            "avocado-oreo": 0,
            "vanilla-keju": 0,
            "lotus-biscoff": 1,
            "stroberi-matcha": 0,
            "taro-chocochips": 0,
            "vanila-regal-keju": 0,
            "vanilla-gojiberry": 0
          }
        },
        {
          "id": "1793987259417",
          "note": "",
          "platform": "GrabFood",
          "received": 55800,
          "createdAt": "2026-11-06T17:47:39.417Z",
          "quantities": {
            "milo": 1,
            "oreo": 1,
            "coklat": 0,
            "durian": 0,
            "mangga": 0,
            "matcha": 0,
            "vanila": 1,
            "stroberi": 0,
            "blueberry": 0,
            "jagung-keju": 0,
            "avocado-oreo": 0,
            "vanilla-keju": 0,
            "lotus-biscoff": 1,
            "stroberi-matcha": 0,
            "taro-chocochips": 0,
            "vanila-regal-keju": 1,
            "vanilla-gojiberry": 0
          }
        },
        {
          "id": "1793987807907",
          "note": "",
          "platform": "GoFood",
          "received": 16066,
          "createdAt": "2026-11-06T17:56:47.907Z",
          "quantities": {
            "milo": 0,
            "oreo": 0,
            "coklat": 0,
            "durian": 0,
            "mangga": 0,
            "matcha": 0,
            "vanila": 0,
            "stroberi": 0,
            "blueberry": 0,
            "jagung-keju": 0,
            "avocado-oreo": 0,
            "vanilla-keju": 0,
            "lotus-biscoff": 1,
            "stroberi-matcha": 0,
            "taro-chocochips": 0,
            "vanila-regal-keju": 0,
            "vanilla-gojiberry": 0
          }
        },
        {
          "id": "1793987824084",
          "note": "",
          "platform": "GoFood",
          "received": 18583,
          "createdAt": "2026-11-06T17:57:04.084Z",
          "quantities": {
            "milo": 1,
            "oreo": 0,
            "coklat": 0,
            "durian": 0,
            "mangga": 0,
            "matcha": 0,
            "vanila": 0,
            "stroberi": 0,
            "blueberry": 0,
            "jagung-keju": 0,
            "avocado-oreo": 0,
            "vanilla-keju": 0,
            "lotus-biscoff": 0,
            "stroberi-matcha": 0,
            "taro-chocochips": 1,
            "vanila-regal-keju": 0,
            "vanilla-gojiberry": 0
          }
        },
        {
          "id": "1793987836045",
          "note": "",
          "platform": "GoFood",
          "received": 15604,
          "createdAt": "2026-11-06T17:57:16.045Z",
          "quantities": {
            "milo": 0,
            "oreo": 1,
            "coklat": 0,
            "durian": 0,
            "mangga": 0,
            "matcha": 0,
            "vanila": 1,
            "stroberi": 0,
            "blueberry": 0,
            "jagung-keju": 0,
            "avocado-oreo": 0,
            "vanilla-keju": 0,
            "lotus-biscoff": 0,
            "stroberi-matcha": 0,
            "taro-chocochips": 0,
            "vanila-regal-keju": 0,
            "vanilla-gojiberry": 0
          }
        },
        {
          "id": "1793987855904",
          "note": "",
          "platform": "GoFood",
          "received": 24303,
          "createdAt": "2026-11-06T17:57:35.904Z",
          "quantities": {
            "milo": 0,
            "oreo": 0,
            "coklat": 0,
            "durian": 0,
            "mangga": 1,
            "matcha": 0,
            "vanila": 0,
            "stroberi": 0,
            "blueberry": 0,
            "jagung-keju": 0,
            "avocado-oreo": 0,
            "vanilla-keju": 0,
            "lotus-biscoff": 0,
            "stroberi-matcha": 0,
            "taro-chocochips": 0,
            "vanila-regal-keju": 0,
            "vanilla-gojiberry": 1
          }
        },
        {
          "id": "1793987948658",
          "note": "",
          "platform": "ShopeeFood",
          "received": 49094,
          "createdAt": "2026-11-06T17:59:08.658Z",
          "quantities": {
            "milo": 0,
            "oreo": 2,
            "coklat": 0,
            "durian": 0,
            "mangga": 0,
            "matcha": 1,
            "vanila": 1,
            "stroberi": 2,
            "blueberry": 0,
            "jagung-keju": 0,
            "avocado-oreo": 0,
            "vanilla-keju": 0,
            "lotus-biscoff": 0,
            "stroberi-matcha": 0,
            "taro-chocochips": 0,
            "vanila-regal-keju": 0,
            "vanilla-gojiberry": 0
          }
        },
        {
          "id": "1793987977846",
          "note": "",
          "platform": "ShopeeFood",
          "received": 53631,
          "createdAt": "2026-11-06T17:59:37.846Z",
          "quantities": {
            "milo": 1,
            "oreo": 2,
            "coklat": 0,
            "durian": 0,
            "mangga": 0,
            "matcha": 0,
            "vanila": 0,
            "stroberi": 0,
            "blueberry": 0,
            "jagung-keju": 0,
            "avocado-oreo": 0,
            "vanilla-keju": 1,
            "lotus-biscoff": 2,
            "stroberi-matcha": 0,
            "taro-chocochips": 0,
            "vanila-regal-keju": 0,
            "vanilla-gojiberry": 0
          }
        },
        {
          "id": "1793988001131",
          "note": "",
          "platform": "ShopeeFood",
          "received": 54195,
          "createdAt": "2026-11-06T18:00:01.131Z",
          "quantities": {
            "milo": 1,
            "oreo": 1,
            "coklat": 1,
            "durian": 0,
            "mangga": 0,
            "matcha": 0,
            "vanila": 1,
            "stroberi": 0,
            "blueberry": 0,
            "jagung-keju": 0,
            "avocado-oreo": 0,
            "vanilla-keju": 1,
            "lotus-biscoff": 1,
            "stroberi-matcha": 0,
            "taro-chocochips": 0,
            "vanila-regal-keju": 0,
            "vanilla-gojiberry": 0
          }
        },
        {
          "id": "1793988026110",
          "note": "",
          "platform": "ShopeeFood",
          "received": 18872,
          "createdAt": "2026-11-06T18:00:26.110Z",
          "quantities": {
            "milo": 1,
            "oreo": 0,
            "coklat": 0,
            "durian": 0,
            "mangga": 0,
            "matcha": 0,
            "vanila": 0,
            "stroberi": 0,
            "blueberry": 0,
            "jagung-keju": 0,
            "avocado-oreo": 0,
            "vanilla-keju": 1,
            "lotus-biscoff": 0,
            "stroberi-matcha": 0,
            "taro-chocochips": 0,
            "vanila-regal-keju": 0,
            "vanilla-gojiberry": 0
          }
        },
        {
          "id": "1793988052523",
          "note": "",
          "platform": "ShopeeFood",
          "received": 8404,
          "createdAt": "2026-11-06T18:00:52.523Z",
          "quantities": {
            "milo": 0,
            "oreo": 0,
            "coklat": 0,
            "durian": 0,
            "mangga": 0,
            "matcha": 1,
            "vanila": 0,
            "stroberi": 0,
            "blueberry": 0,
            "jagung-keju": 0,
            "avocado-oreo": 0,
            "vanilla-keju": 0,
            "lotus-biscoff": 0,
            "stroberi-matcha": 0,
            "taro-chocochips": 0,
            "vanila-regal-keju": 0,
            "vanilla-gojiberry": 0
          }
        },
        {
          "id": "1793988112202",
          "note": "hasil 6 november kurang 33.300",
          "platform": "ShopeeFood",
          "received": 51894,
          "createdAt": "2026-11-06T18:01:52.202Z",
          "quantities": {
            "milo": 1,
            "oreo": 1,
            "coklat": 0,
            "durian": 1,
            "mangga": 1,
            "matcha": 0,
            "vanila": 1,
            "stroberi": 0,
            "blueberry": 0,
            "jagung-keju": 0,
            "avocado-oreo": 0,
            "vanilla-keju": 0,
            "lotus-biscoff": 1,
            "stroberi-matcha": 0,
            "taro-chocochips": 0,
            "vanila-regal-keju": 0,
            "vanilla-gojiberry": 0
          }
        }
      ],
      "stroberi-matcha": 0,
      "taro-chocochips": 0,
      "vanila-regal-keju": 0,
      "vanilla-gojiberry": 0
    }
  },
  {
    "date": "2026-11-08",
    "sales": {
      "milo": 0,
      "oreo": 1,
      "coklat": 0,
      "durian": 0,
      "mangga": 0,
      "matcha": 0,
      "vanila": 0,
      "stroberi": 0,
      "blueberry": 0,
      "jagung-keju": 0,
      "avocado-oreo": 0,
      "vanilla-keju": 0,
      "lotus-biscoff": 1,
      "__onlineOrders": [
        {
          "id": "1794241208553",
          "note": "semua grab",
          "platform": "GrabFood",
          "received": 33700,
          "createdAt": "2026-11-09T16:20:08.553Z",
          "quantities": {
            "milo": 0,
            "oreo": 2,
            "coklat": 1,
            "durian": 0,
            "mangga": 0,
            "matcha": 0,
            "vanila": 0,
            "stroberi": 0,
            "blueberry": 0,
            "jagung-keju": 0,
            "avocado-oreo": 0,
            "vanilla-keju": 1,
            "lotus-biscoff": 1,
            "stroberi-matcha": 0,
            "taro-chocochips": 0,
            "vanila-regal-keju": 0,
            "vanilla-gojiberry": 0
          }
        },
        {
          "id": "1794241436508",
          "note": "keterima 141.327, termasuk gofood tgl 7",
          "platform": "GoFood",
          "received": 134395,
          "createdAt": "2026-11-09T16:23:56.508Z",
          "quantities": {
            "milo": 0,
            "oreo": 0,
            "coklat": 1,
            "durian": 2,
            "mangga": 1,
            "matcha": 1,
            "vanila": 1,
            "stroberi": 1,
            "blueberry": 1,
            "jagung-keju": 0,
            "avocado-oreo": 0,
            "vanilla-keju": 1,
            "lotus-biscoff": 0,
            "stroberi-matcha": 2,
            "taro-chocochips": 1,
            "vanila-regal-keju": 0,
            "vanilla-gojiberry": 0
          }
        },
        {
          "id": "1794241988892",
          "note": "",
          "platform": "ShopeeFood",
          "received": 332478,
          "createdAt": "2026-11-09T16:33:08.892Z",
          "quantities": {
            "milo": 3,
            "oreo": 7,
            "coklat": 9,
            "durian": 4,
            "mangga": 1,
            "matcha": 3,
            "vanila": 2,
            "stroberi": 3,
            "blueberry": 1,
            "jagung-keju": 1,
            "avocado-oreo": 0,
            "vanilla-keju": 1,
            "lotus-biscoff": 1,
            "stroberi-matcha": 1,
            "taro-chocochips": 0,
            "vanila-regal-keju": 0,
            "vanilla-gojiberry": 1
          }
        }
      ],
      "stroberi-matcha": 0,
      "taro-chocochips": 0,
      "vanila-regal-keju": 0,
      "vanilla-gojiberry": 1
    }
  },
  {
    "date": "2026-11-07",
    "sales": {
      "__onlineOrders": [
        {
          "id": "1794123435452",
          "note": "",
          "platform": "GrabFood",
          "received": 90022,
          "createdAt": "2026-11-08T07:37:15.452Z",
          "quantities": {
            "milo": 1,
            "oreo": 0,
            "coklat": 2,
            "durian": 0,
            "mangga": 1,
            "matcha": 0,
            "vanila": 2,
            "stroberi": 1,
            "blueberry": 0,
            "jagung-keju": 0,
            "avocado-oreo": 0,
            "vanilla-keju": 1,
            "lotus-biscoff": 1,
            "stroberi-matcha": 0,
            "taro-chocochips": 0,
            "vanila-regal-keju": 0,
            "vanilla-gojiberry": 0
          }
        },
        {
          "id": "1794123459399",
          "note": "",
          "platform": "GrabFood",
          "received": 66730,
          "createdAt": "2026-11-08T07:37:39.399Z",
          "quantities": {
            "milo": 0,
            "oreo": 0,
            "coklat": 2,
            "durian": 0,
            "mangga": 0,
            "matcha": 0,
            "vanila": 0,
            "stroberi": 0,
            "blueberry": 0,
            "jagung-keju": 0,
            "avocado-oreo": 0,
            "vanilla-keju": 0,
            "lotus-biscoff": 2,
            "stroberi-matcha": 0,
            "taro-chocochips": 0,
            "vanila-regal-keju": 2,
            "vanilla-gojiberry": 0
          }
        },
        {
          "id": "1794123507883",
          "note": "",
          "platform": "GrabFood",
          "received": 95963,
          "createdAt": "2026-11-08T07:38:27.883Z",
          "quantities": {
            "milo": 1,
            "oreo": 1,
            "coklat": 1,
            "durian": 1,
            "mangga": 1,
            "matcha": 0,
            "vanila": 0,
            "stroberi": 1,
            "blueberry": 0,
            "jagung-keju": 1,
            "avocado-oreo": 0,
            "vanilla-keju": 1,
            "lotus-biscoff": 1,
            "stroberi-matcha": 0,
            "taro-chocochips": 0,
            "vanila-regal-keju": 0,
            "vanilla-gojiberry": 0
          }
        },
        {
          "id": "1794124357838",
          "note": "",
          "platform": "GoFood",
          "received": 6930,
          "createdAt": "2026-11-08T07:52:37.838Z",
          "quantities": {
            "milo": 0,
            "oreo": 1,
            "coklat": 0,
            "durian": 1,
            "mangga": 0,
            "matcha": 0,
            "vanila": 0,
            "stroberi": 0,
            "blueberry": 0,
            "jagung-keju": 0,
            "avocado-oreo": 0,
            "vanilla-keju": 0,
            "lotus-biscoff": 0,
            "stroberi-matcha": 0,
            "taro-chocochips": 0,
            "vanila-regal-keju": 0,
            "vanilla-gojiberry": 0
          }
        },
        {
          "id": "1794124725833",
          "note": "",
          "platform": "ShopeeFood",
          "received": 315486,
          "createdAt": "2026-11-08T07:58:45.833Z",
          "quantities": {
            "milo": 0,
            "oreo": 5,
            "coklat": 6,
            "durian": 2,
            "mangga": 2,
            "matcha": 1,
            "vanila": 2,
            "stroberi": 4,
            "blueberry": 0,
            "jagung-keju": 1,
            "avocado-oreo": 0,
            "vanilla-keju": 2,
            "lotus-biscoff": 4,
            "stroberi-matcha": 0,
            "taro-chocochips": 1,
            "vanila-regal-keju": 2,
            "vanilla-gojiberry": 1
          }
        }
      ]
    }
  },
  {
    "date": "2026-11-09",
    "sales": {
      "__onlineOrders": [
        {
          "id": "1794241775293",
          "note": "",
          "platform": "ShopeeFood",
          "received": 426975,
          "createdAt": "2026-11-09T16:29:35.293Z",
          "quantities": {
            "milo": 5,
            "oreo": 8,
            "coklat": 12,
            "durian": 1,
            "mangga": 0,
            "matcha": 3,
            "vanila": 2,
            "stroberi": 5,
            "blueberry": 0,
            "jagung-keju": 0,
            "avocado-oreo": 1,
            "vanilla-keju": 0,
            "lotus-biscoff": 4,
            "stroberi-matcha": 2,
            "taro-chocochips": 1,
            "vanila-regal-keju": 1,
            "vanilla-gojiberry": 3
          }
        },
        {
          "id": "1794242045824",
          "note": "",
          "platform": "GoFood",
          "received": 45136,
          "createdAt": "2026-11-09T16:34:05.824Z",
          "quantities": {
            "milo": 1,
            "oreo": 0,
            "coklat": 0,
            "durian": 0,
            "mangga": 0,
            "matcha": 0,
            "vanila": 1,
            "stroberi": 1,
            "blueberry": 0,
            "jagung-keju": 1,
            "avocado-oreo": 0,
            "vanilla-keju": 0,
            "lotus-biscoff": 0,
            "stroberi-matcha": 0,
            "taro-chocochips": 0,
            "vanila-regal-keju": 0,
            "vanilla-gojiberry": 1
          }
        },
        {
          "id": "1794242086309",
          "note": "",
          "platform": "GoFood",
          "received": 5740,
          "createdAt": "2026-11-09T16:34:46.309Z",
          "quantities": {
            "milo": 0,
            "oreo": 0,
            "coklat": 2,
            "durian": 0,
            "mangga": 0,
            "matcha": 0,
            "vanila": 0,
            "stroberi": 0,
            "blueberry": 0,
            "jagung-keju": 0,
            "avocado-oreo": 0,
            "vanilla-keju": 0,
            "lotus-biscoff": 0,
            "stroberi-matcha": 0,
            "taro-chocochips": 0,
            "vanila-regal-keju": 0,
            "vanilla-gojiberry": 0
          }
        }
      ]
    }
  },
  {
    "date": "2026-11-10",
    "sales": {
      "__onlineOrders": [
        {
          "id": "1794326136151",
          "note": "",
          "platform": "GrabFood",
          "received": 134890,
          "createdAt": "2026-11-10T15:55:36.151Z",
          "quantities": {
            "milo": 5,
            "oreo": 0,
            "coklat": 0,
            "durian": 1,
            "mangga": 0,
            "matcha": 1,
            "vanila": 5,
            "stroberi": 1,
            "blueberry": 0,
            "jagung-keju": 1,
            "avocado-oreo": 0,
            "vanilla-keju": 0,
            "lotus-biscoff": 0,
            "stroberi-matcha": 0,
            "taro-chocochips": 0,
            "vanila-regal-keju": 0,
            "vanilla-gojiberry": 0
          }
        },
        {
          "id": "1794326181927",
          "note": "",
          "platform": "GoFood",
          "received": 33800,
          "createdAt": "2026-11-10T15:56:21.927Z",
          "quantities": {
            "milo": 0,
            "oreo": 0,
            "coklat": 0,
            "durian": 0,
            "mangga": 0,
            "matcha": 0,
            "vanila": 1,
            "stroberi": 0,
            "blueberry": 1,
            "jagung-keju": 0,
            "avocado-oreo": 0,
            "vanilla-keju": 0,
            "lotus-biscoff": 0,
            "stroberi-matcha": 0,
            "taro-chocochips": 0,
            "vanila-regal-keju": 0,
            "vanilla-gojiberry": 0
          }
        },
        {
          "id": "1794326441007",
          "note": "",
          "platform": "ShopeeFood",
          "received": 297769,
          "createdAt": "2026-11-10T16:00:41.007Z",
          "quantities": {
            "milo": 5,
            "oreo": 2,
            "coklat": 2,
            "durian": 1,
            "mangga": 0,
            "matcha": 1,
            "vanila": 5,
            "stroberi": 5,
            "blueberry": 0,
            "jagung-keju": 2,
            "avocado-oreo": 0,
            "vanilla-keju": 3,
            "lotus-biscoff": 3,
            "stroberi-matcha": 0,
            "taro-chocochips": 1,
            "vanila-regal-keju": 2,
            "vanilla-gojiberry": 1
          }
        }
      ]
    }
  },
  {
    "date": "2026-11-11",
    "sales": {
      "milo": 0,
      "oreo": 0,
      "coklat": 0,
      "durian": 0,
      "mangga": 0,
      "matcha": 0,
      "vanila": 0,
      "stroberi": 1,
      "blueberry": 0,
      "jagung-keju": 0,
      "avocado-oreo": 0,
      "vanilla-keju": 0,
      "lotus-biscoff": 0,
      "__onlineOrders": [
        {
          "id": "1794414053148",
          "note": "",
          "platform": "GrabFood",
          "received": 80800,
          "createdAt": "2026-11-11T16:20:53.148Z",
          "quantities": {
            "milo": 0,
            "oreo": 0,
            "coklat": 0,
            "durian": 1,
            "mangga": 0,
            "matcha": 0,
            "vanila": 0,
            "stroberi": 0,
            "blueberry": 0,
            "jagung-keju": 0,
            "avocado-oreo": 1,
            "vanilla-keju": 1,
            "lotus-biscoff": 0,
            "stroberi-matcha": 0,
            "taro-chocochips": 1,
            "vanila-regal-keju": 1,
            "vanilla-gojiberry": 0
          }
        },
        {
          "id": "1794414110845",
          "note": "",
          "platform": "GoFood",
          "received": 48608,
          "createdAt": "2026-11-11T16:21:50.845Z",
          "quantities": {
            "milo": 0,
            "oreo": 0,
            "coklat": 0,
            "durian": 0,
            "mangga": 0,
            "matcha": 2,
            "vanila": 0,
            "stroberi": 0,
            "blueberry": 0,
            "jagung-keju": 1,
            "avocado-oreo": 0,
            "vanilla-keju": 0,
            "lotus-biscoff": 0,
            "stroberi-matcha": 0,
            "taro-chocochips": 1,
            "vanila-regal-keju": 0,
            "vanilla-gojiberry": 0
          }
        },
        {
          "id": "1794414341620",
          "note": "",
          "platform": "ShopeeFood",
          "received": 357721,
          "createdAt": "2026-11-11T16:25:41.620Z",
          "quantities": {
            "milo": 3,
            "oreo": 1,
            "coklat": 2,
            "durian": 2,
            "mangga": 1,
            "matcha": 3,
            "vanila": 6,
            "stroberi": 5,
            "blueberry": 1,
            "jagung-keju": 0,
            "avocado-oreo": 3,
            "vanilla-keju": 2,
            "lotus-biscoff": 1,
            "stroberi-matcha": 2,
            "taro-chocochips": 2,
            "vanila-regal-keju": 1,
            "vanilla-gojiberry": 0
          }
        }
      ],
      "stroberi-matcha": 0,
      "taro-chocochips": 0,
      "vanila-regal-keju": 2,
      "vanilla-gojiberry": 0
    }
  },
  {
    "date": "2026-11-12",
    "sales": {
      "milo": 0,
      "oreo": 0,
      "coklat": 0,
      "durian": 2,
      "mangga": 0,
      "matcha": 0,
      "vanila": 0,
      "stroberi": 0,
      "blueberry": 0,
      "jagung-keju": 1,
      "avocado-oreo": 0,
      "vanilla-keju": 1,
      "lotus-biscoff": 0,
      "__onlineOrders": [
        {
          "id": "1794583615841",
          "note": "",
          "platform": "GrabFood",
          "received": 24900,
          "createdAt": "2026-11-13T15:26:55.841Z",
          "quantities": {
            "milo": 0,
            "oreo": 0,
            "coklat": 0,
            "durian": 1,
            "mangga": 0,
            "matcha": 0,
            "vanila": 0,
            "stroberi": 0,
            "blueberry": 0,
            "jagung-keju": 0,
            "avocado-oreo": 0,
            "vanilla-keju": 1,
            "lotus-biscoff": 0,
            "stroberi-matcha": 0,
            "taro-chocochips": 0,
            "vanila-regal-keju": 0,
            "vanilla-gojiberry": 0
          }
        },
        {
          "id": "1794583756527",
          "note": "",
          "platform": "GoFood",
          "received": 38350,
          "createdAt": "2026-11-13T15:29:16.527Z",
          "quantities": {
            "milo": 0,
            "oreo": 0,
            "coklat": 0,
            "durian": 0,
            "mangga": 0,
            "matcha": 0,
            "vanila": 2,
            "stroberi": 0,
            "blueberry": 0,
            "jagung-keju": 0,
            "avocado-oreo": 0,
            "vanilla-keju": 0,
            "lotus-biscoff": 0,
            "stroberi-matcha": 0,
            "taro-chocochips": 0,
            "vanila-regal-keju": 1,
            "vanilla-gojiberry": 0
          }
        },
        {
          "id": "1794583868176",
          "note": "",
          "platform": "ShopeeFood",
          "received": 70075,
          "createdAt": "2026-11-13T15:31:08.176Z",
          "quantities": {
            "milo": 0,
            "oreo": 0,
            "coklat": 0,
            "durian": 2,
            "mangga": 0,
            "matcha": 1,
            "vanila": 0,
            "stroberi": 0,
            "blueberry": 0,
            "jagung-keju": 0,
            "avocado-oreo": 1,
            "vanilla-keju": 1,
            "lotus-biscoff": 0,
            "stroberi-matcha": 0,
            "taro-chocochips": 1,
            "vanila-regal-keju": 1,
            "vanilla-gojiberry": 0
          }
        }
      ],
      "stroberi-matcha": 0,
      "taro-chocochips": 1,
      "vanila-regal-keju": 1,
      "vanilla-gojiberry": 1
    }
  },
  {
    "date": "2026-11-13",
    "sales": {
      "milo": 0,
      "oreo": 0,
      "coklat": 0,
      "durian": 0,
      "mangga": 0,
      "matcha": 0,
      "vanila": 0,
      "stroberi": 0,
      "blueberry": 0,
      "jagung-keju": 1,
      "avocado-oreo": 0,
      "vanilla-keju": 1,
      "lotus-biscoff": 0,
      "__onlineOrders": [
        {
          "id": "1794584126823",
          "note": "",
          "platform": "ShopeeFood",
          "received": 93292,
          "createdAt": "2026-11-13T15:35:26.823Z",
          "quantities": {
            "milo": 0,
            "oreo": 0,
            "coklat": 0,
            "durian": 2,
            "mangga": 1,
            "matcha": 2,
            "vanila": 1,
            "stroberi": 1,
            "blueberry": 0,
            "jagung-keju": 0,
            "avocado-oreo": 0,
            "vanilla-keju": 2,
            "lotus-biscoff": 0,
            "stroberi-matcha": 0,
            "taro-chocochips": 0,
            "vanila-regal-keju": 0,
            "vanilla-gojiberry": 1
          }
        },
        {
          "id": "1794584291477",
          "note": "",
          "platform": "GoFood",
          "received": 207474,
          "createdAt": "2026-11-13T15:38:11.477Z",
          "quantities": {
            "milo": 0,
            "oreo": 0,
            "coklat": 0,
            "durian": 2,
            "mangga": 1,
            "matcha": 3,
            "vanila": 1,
            "stroberi": 0,
            "blueberry": 3,
            "jagung-keju": 1,
            "avocado-oreo": 1,
            "vanilla-keju": 1,
            "lotus-biscoff": 0,
            "stroberi-matcha": 2,
            "taro-chocochips": 0,
            "vanila-regal-keju": 1,
            "vanilla-gojiberry": 3
          }
        }
      ],
      "stroberi-matcha": 0,
      "taro-chocochips": 0,
      "vanila-regal-keju": 0,
      "vanilla-gojiberry": 0
    }
  },
  {
    "date": "2026-11-14",
    "sales": {
      "milo": 0,
      "oreo": 1,
      "coklat": 2,
      "durian": 0,
      "mangga": 1,
      "matcha": 0,
      "vanila": 0,
      "stroberi": 0,
      "blueberry": 1,
      "jagung-keju": 0,
      "avocado-oreo": 0,
      "vanilla-keju": 0,
      "lotus-biscoff": 0,
      "__onlineOrders": [
        {
          "id": "1794674056228",
          "note": "",
          "platform": "GoFood",
          "received": 87590,
          "createdAt": "2026-11-14T16:34:16.228Z",
          "quantities": {
            "milo": 0,
            "oreo": 1,
            "coklat": 4,
            "durian": 1,
            "mangga": 0,
            "matcha": 0,
            "vanila": 0,
            "stroberi": 0,
            "blueberry": 1,
            "jagung-keju": 0,
            "avocado-oreo": 1,
            "vanilla-keju": 0,
            "lotus-biscoff": 0,
            "stroberi-matcha": 0,
            "taro-chocochips": 0,
            "vanila-regal-keju": 0,
            "vanilla-gojiberry": 1
          }
        },
        {
          "id": "1794674266354",
          "note": "",
          "platform": "GrabFood",
          "received": 46080,
          "createdAt": "2026-11-14T16:37:46.354Z",
          "quantities": {
            "milo": 0,
            "oreo": 1,
            "coklat": 2,
            "durian": 0,
            "mangga": 0,
            "matcha": 1,
            "vanila": 0,
            "stroberi": 0,
            "blueberry": 0,
            "jagung-keju": 0,
            "avocado-oreo": 0,
            "vanilla-keju": 1,
            "lotus-biscoff": 0,
            "stroberi-matcha": 0,
            "taro-chocochips": 0,
            "vanila-regal-keju": 0,
            "vanilla-gojiberry": 0
          }
        },
        {
          "id": "1794674600650",
          "note": "",
          "platform": "ShopeeFood",
          "received": 371681,
          "createdAt": "2026-11-14T16:43:20.650Z",
          "quantities": {
            "milo": 0,
            "oreo": 9,
            "coklat": 8,
            "durian": 1,
            "mangga": 0,
            "matcha": 6,
            "vanila": 0,
            "stroberi": 1,
            "blueberry": 1,
            "jagung-keju": 3,
            "avocado-oreo": 0,
            "vanilla-keju": 3,
            "lotus-biscoff": 0,
            "stroberi-matcha": 1,
            "taro-chocochips": 4,
            "vanila-regal-keju": 0,
            "vanilla-gojiberry": 1
          }
        }
      ],
      "stroberi-matcha": 3,
      "taro-chocochips": 0,
      "vanila-regal-keju": 0,
      "vanilla-gojiberry": 0
    }
  },
  {
    "date": "2026-11-15",
    "sales": {
      "milo": 0,
      "oreo": 1,
      "coklat": 4,
      "durian": 0,
      "mangga": 2,
      "matcha": 1,
      "vanila": 2,
      "stroberi": 1,
      "blueberry": 1,
      "jagung-keju": 0,
      "avocado-oreo": 1,
      "vanilla-keju": 0,
      "lotus-biscoff": 0,
      "__onlineOrders": [
        {
          "id": "1794757099192",
          "note": "",
          "platform": "GoFood",
          "received": 83151,
          "createdAt": "2026-11-15T15:38:19.192Z",
          "quantities": {
            "milo": 0,
            "oreo": 4,
            "coklat": 2,
            "durian": 0,
            "mangga": 0,
            "matcha": 2,
            "vanila": 0,
            "stroberi": 0,
            "blueberry": 0,
            "jagung-keju": 0,
            "avocado-oreo": 0,
            "vanilla-keju": 0,
            "lotus-biscoff": 0,
            "stroberi-matcha": 0,
            "taro-chocochips": 0,
            "vanila-regal-keju": 0,
            "vanilla-gojiberry": 1
          }
        },
        {
          "id": "1794757408146",
          "note": "",
          "platform": "ShopeeFood",
          "received": 280995,
          "createdAt": "2026-11-15T15:43:28.146Z",
          "quantities": {
            "milo": 0,
            "oreo": 8,
            "coklat": 9,
            "durian": 1,
            "mangga": 3,
            "matcha": 2,
            "vanila": 3,
            "stroberi": 0,
            "blueberry": 0,
            "jagung-keju": 2,
            "avocado-oreo": 1,
            "vanilla-keju": 0,
            "lotus-biscoff": 0,
            "stroberi-matcha": 1,
            "taro-chocochips": 1,
            "vanila-regal-keju": 0,
            "vanilla-gojiberry": 0
          }
        }
      ],
      "stroberi-matcha": 1,
      "taro-chocochips": 1,
      "vanila-regal-keju": 0,
      "vanilla-gojiberry": 1
    }
  },
  {
    "date": "2026-11-16",
    "sales": {
      "milo": 0,
      "oreo": 2,
      "coklat": 1,
      "durian": 0,
      "mangga": 0,
      "matcha": 1,
      "vanila": 1,
      "stroberi": 1,
      "blueberry": 1,
      "jagung-keju": 0,
      "avocado-oreo": 0,
      "vanilla-keju": 0,
      "lotus-biscoff": 2,
      "__onlineOrders": [
        {
          "id": "1794936079937",
          "note": "",
          "platform": "GoFood",
          "received": 62549,
          "createdAt": "2026-11-17T17:21:19.937Z",
          "quantities": {
            "milo": 0,
            "oreo": 1,
            "coklat": 0,
            "durian": 0,
            "mangga": 0,
            "matcha": 1,
            "vanila": 0,
            "stroberi": 0,
            "blueberry": 0,
            "jagung-keju": 0,
            "avocado-oreo": 1,
            "vanilla-keju": 0,
            "lotus-biscoff": 1,
            "stroberi-matcha": 0,
            "taro-chocochips": 1,
            "vanila-regal-keju": 0,
            "vanilla-gojiberry": 0
          }
        },
        {
          "id": "1794936802410",
          "note": "",
          "platform": "ShopeeFood",
          "received": 44436,
          "createdAt": "2026-11-17T17:33:22.410Z",
          "quantities": {
            "milo": 1,
            "oreo": 3,
            "coklat": 1,
            "durian": 0,
            "mangga": 1,
            "matcha": 0,
            "vanila": 1,
            "stroberi": 0,
            "blueberry": 0,
            "jagung-keju": 0,
            "avocado-oreo": 0,
            "vanilla-keju": 0,
            "lotus-biscoff": 0,
            "stroberi-matcha": 0,
            "taro-chocochips": 0,
            "vanila-regal-keju": 0,
            "vanilla-gojiberry": 1
          }
        }
      ],
      "stroberi-matcha": 0,
      "taro-chocochips": 1,
      "vanila-regal-keju": 0,
      "vanilla-gojiberry": 2
    }
  },
  {
    "date": "2026-11-17",
    "sales": {
      "milo": 1,
      "oreo": 1,
      "coklat": 0,
      "durian": 0,
      "mangga": 0,
      "matcha": 0,
      "vanila": 0,
      "stroberi": 0,
      "blueberry": 0,
      "jagung-keju": 0,
      "avocado-oreo": 0,
      "vanilla-keju": 0,
      "lotus-biscoff": 1,
      "__onlineOrders": [
        {
          "id": "1794936945115",
          "note": "",
          "platform": "GrabFood",
          "received": 36200,
          "createdAt": "2026-11-17T17:35:45.115Z",
          "quantities": {
            "milo": 0,
            "oreo": 0,
            "coklat": 0,
            "durian": 0,
            "mangga": 0,
            "matcha": 0,
            "vanila": 1,
            "stroberi": 0,
            "blueberry": 0,
            "jagung-keju": 0,
            "avocado-oreo": 0,
            "vanilla-keju": 0,
            "lotus-biscoff": 2,
            "stroberi-matcha": 0,
            "taro-chocochips": 0,
            "vanila-regal-keju": 0,
            "vanilla-gojiberry": 0
          }
        },
        {
          "id": "1794937026759",
          "note": "",
          "platform": "GoFood",
          "received": 75319,
          "createdAt": "2026-11-17T17:37:06.759Z",
          "quantities": {
            "milo": 1,
            "oreo": 4,
            "coklat": 1,
            "durian": 0,
            "mangga": 0,
            "matcha": 0,
            "vanila": 1,
            "stroberi": 1,
            "blueberry": 0,
            "jagung-keju": 0,
            "avocado-oreo": 0,
            "vanilla-keju": 0,
            "lotus-biscoff": 0,
            "stroberi-matcha": 0,
            "taro-chocochips": 0,
            "vanila-regal-keju": 0,
            "vanilla-gojiberry": 0
          }
        },
        {
          "id": "1794937162457",
          "note": "",
          "platform": "GoFood",
          "received": 145248,
          "createdAt": "2026-11-17T17:39:22.457Z",
          "quantities": {
            "milo": 0,
            "oreo": 5,
            "coklat": 0,
            "durian": 0,
            "mangga": 1,
            "matcha": 2,
            "vanila": 1,
            "stroberi": 1,
            "blueberry": 1,
            "jagung-keju": 0,
            "avocado-oreo": 0,
            "vanilla-keju": 0,
            "lotus-biscoff": 3,
            "stroberi-matcha": 0,
            "taro-chocochips": 0,
            "vanila-regal-keju": 0,
            "vanilla-gojiberry": 1
          }
        }
      ],
      "stroberi-matcha": 0,
      "taro-chocochips": 0,
      "vanila-regal-keju": 0,
      "vanilla-gojiberry": 0
    }
  },
  {
    "date": "2026-11-18",
    "sales": {
      "milo": 0,
      "oreo": 1,
      "coklat": 0,
      "durian": 0,
      "mangga": 0,
      "matcha": 0,
      "vanila": 1,
      "stroberi": 0,
      "blueberry": 1,
      "jagung-keju": 0,
      "avocado-oreo": 0,
      "vanilla-keju": 0,
      "lotus-biscoff": 1,
      "__onlineOrders": [
        {
          "id": "1795013620126",
          "note": "",
          "platform": "GoFood",
          "received": 52317,
          "createdAt": "2026-11-18T14:53:40.126Z",
          "quantities": {
            "milo": 1,
            "oreo": 1,
            "coklat": 1,
            "durian": 0,
            "mangga": 0,
            "matcha": 0,
            "vanila": 0,
            "stroberi": 0,
            "blueberry": 0,
            "jagung-keju": 0,
            "avocado-oreo": 0,
            "vanilla-keju": 0,
            "lotus-biscoff": 1,
            "stroberi-matcha": 0,
            "taro-chocochips": 0,
            "vanila-regal-keju": 0,
            "vanilla-gojiberry": 0
          }
        },
        {
          "id": "1795014049727",
          "note": "blm potong iklan 26",
          "platform": "ShopeeFood",
          "received": 298375,
          "createdAt": "2026-11-18T15:00:49.727Z",
          "quantities": {
            "milo": 2,
            "oreo": 5,
            "coklat": 7,
            "durian": 0,
            "mangga": 1,
            "matcha": 1,
            "vanila": 1,
            "stroberi": 5,
            "blueberry": 2,
            "jagung-keju": 1,
            "avocado-oreo": 0,
            "vanilla-keju": 0,
            "lotus-biscoff": 4,
            "stroberi-matcha": 2,
            "taro-chocochips": 0,
            "vanila-regal-keju": 0,
            "vanilla-gojiberry": 0
          }
        }
      ],
      "stroberi-matcha": 1,
      "taro-chocochips": 0,
      "vanila-regal-keju": 0,
      "vanilla-gojiberry": 1
    }
  },
  {
    "date": "2026-11-19",
    "sales": {
      "milo": 1,
      "oreo": 0,
      "coklat": 0,
      "durian": 0,
      "mangga": 0,
      "matcha": 0,
      "vanila": 0,
      "stroberi": 0,
      "blueberry": 1,
      "jagung-keju": 0,
      "avocado-oreo": 0,
      "vanilla-keju": 0,
      "lotus-biscoff": 0,
      "__onlineOrders": [
        {
          "id": "1795185940406",
          "note": "",
          "platform": "GrabFood",
          "received": 19940,
          "createdAt": "2026-11-20T14:45:40.406Z",
          "quantities": {
            "milo": 0,
            "oreo": 1,
            "coklat": 0,
            "durian": 0,
            "mangga": 0,
            "matcha": 0,
            "vanila": 0,
            "stroberi": 0,
            "blueberry": 0,
            "jagung-keju": 0,
            "avocado-oreo": 0,
            "vanilla-keju": 0,
            "lotus-biscoff": 0,
            "stroberi-matcha": 0,
            "taro-chocochips": 1,
            "vanila-regal-keju": 0,
            "vanilla-gojiberry": 0
          }
        },
        {
          "id": "1795186022511",
          "note": "",
          "platform": "GoFood",
          "received": 40040,
          "createdAt": "2026-11-20T14:47:02.511Z",
          "quantities": {
            "milo": 0,
            "oreo": 1,
            "coklat": 0,
            "durian": 0,
            "mangga": 0,
            "matcha": 1,
            "vanila": 0,
            "stroberi": 0,
            "blueberry": 2,
            "jagung-keju": 0,
            "avocado-oreo": 0,
            "vanilla-keju": 0,
            "lotus-biscoff": 0,
            "stroberi-matcha": 0,
            "taro-chocochips": 0,
            "vanila-regal-keju": 0,
            "vanilla-gojiberry": 0
          }
        },
        {
          "id": "1795186212504",
          "note": "sudah potong iklan, harusnya 364.349",
          "platform": "ShopeeFood",
          "received": 337698,
          "createdAt": "2026-11-20T14:50:12.504Z",
          "quantities": {
            "milo": 3,
            "oreo": 10,
            "coklat": 8,
            "durian": 0,
            "mangga": 0,
            "matcha": 3,
            "vanila": 4,
            "stroberi": 1,
            "blueberry": 1,
            "jagung-keju": 0,
            "avocado-oreo": 0,
            "vanilla-keju": 0,
            "lotus-biscoff": 3,
            "stroberi-matcha": 2,
            "taro-chocochips": 4,
            "vanila-regal-keju": 0,
            "vanilla-gojiberry": 0
          }
        }
      ],
      "stroberi-matcha": 0,
      "taro-chocochips": 0,
      "vanila-regal-keju": 0,
      "vanilla-gojiberry": 0
    }
  },
  {
    "date": "2026-11-20",
    "sales": {
      "milo": 1,
      "oreo": 3,
      "coklat": 2,
      "durian": 0,
      "mangga": 1,
      "matcha": 1,
      "vanila": 1,
      "stroberi": 0,
      "blueberry": 0,
      "jagung-keju": 0,
      "avocado-oreo": 0,
      "vanilla-keju": 0,
      "lotus-biscoff": 1,
      "__onlineOrders": [
        {
          "id": "1795186379507",
          "note": "blm potong iklan",
          "platform": "ShopeeFood",
          "received": 127888,
          "createdAt": "2026-11-20T14:52:59.507Z",
          "quantities": {
            "milo": 0,
            "oreo": 5,
            "coklat": 3,
            "durian": 0,
            "mangga": 2,
            "matcha": 0,
            "vanila": 0,
            "stroberi": 1,
            "blueberry": 0,
            "jagung-keju": 1,
            "avocado-oreo": 0,
            "vanilla-keju": 0,
            "lotus-biscoff": 2,
            "stroberi-matcha": 0,
            "taro-chocochips": 0,
            "vanila-regal-keju": 0,
            "vanilla-gojiberry": 0
          }
        },
        {
          "id": "1795186472972",
          "note": "",
          "platform": "GoFood",
          "received": 79699,
          "createdAt": "2026-11-20T14:54:32.972Z",
          "quantities": {
            "milo": 1,
            "oreo": 0,
            "coklat": 1,
            "durian": 0,
            "mangga": 0,
            "matcha": 2,
            "vanila": 0,
            "stroberi": 0,
            "blueberry": 0,
            "jagung-keju": 0,
            "avocado-oreo": 0,
            "vanilla-keju": 0,
            "lotus-biscoff": 2,
            "stroberi-matcha": 0,
            "taro-chocochips": 0,
            "vanila-regal-keju": 0,
            "vanilla-gojiberry": 0
          }
        },
        {
          "id": "1795186507176",
          "note": "",
          "platform": "GrabFood",
          "received": 27280,
          "createdAt": "2026-11-20T14:55:07.176Z",
          "quantities": {
            "milo": 0,
            "oreo": 0,
            "coklat": 0,
            "durian": 0,
            "mangga": 0,
            "matcha": 0,
            "vanila": 0,
            "stroberi": 0,
            "blueberry": 0,
            "jagung-keju": 0,
            "avocado-oreo": 0,
            "vanilla-keju": 0,
            "lotus-biscoff": 2,
            "stroberi-matcha": 0,
            "taro-chocochips": 0,
            "vanila-regal-keju": 0,
            "vanilla-gojiberry": 0
          }
        }
      ],
      "stroberi-matcha": 0,
      "taro-chocochips": 0,
      "vanila-regal-keju": 0,
      "vanilla-gojiberry": 0
    }
  },
  {
    "date": "2026-11-21",
    "sales": {
      "milo": 0,
      "oreo": 0,
      "coklat": 0,
      "durian": 0,
      "mangga": 1,
      "matcha": 1,
      "vanila": 1,
      "stroberi": 0,
      "blueberry": 0,
      "jagung-keju": 0,
      "avocado-oreo": 0,
      "vanilla-keju": 0,
      "lotus-biscoff": 0,
      "__onlineOrders": [
        {
          "id": "1795283757755",
          "note": "",
          "platform": "GrabFood",
          "received": 36580,
          "createdAt": "2026-11-21T17:55:57.755Z",
          "quantities": {
            "milo": 0,
            "oreo": 1,
            "coklat": 0,
            "durian": 0,
            "mangga": 0,
            "matcha": 0,
            "vanila": 1,
            "stroberi": 0,
            "blueberry": 0,
            "jagung-keju": 0,
            "avocado-oreo": 0,
            "vanilla-keju": 0,
            "lotus-biscoff": 1,
            "stroberi-matcha": 0,
            "taro-chocochips": 0,
            "vanila-regal-keju": 0,
            "vanilla-gojiberry": 0
          }
        },
        {
          "id": "1795285062365",
          "note": "blm potong iklan",
          "platform": "ShopeeFood",
          "received": 582017,
          "createdAt": "2026-11-21T18:17:42.365Z",
          "quantities": {
            "milo": 6,
            "oreo": 15,
            "coklat": 14,
            "durian": 2,
            "mangga": 2,
            "matcha": 2,
            "vanila": 4,
            "stroberi": 2,
            "blueberry": 0,
            "jagung-keju": 0,
            "avocado-oreo": 1,
            "vanilla-keju": 2,
            "lotus-biscoff": 5,
            "stroberi-matcha": 2,
            "taro-chocochips": 0,
            "vanila-regal-keju": 6,
            "vanilla-gojiberry": 0
          }
        }
      ],
      "stroberi-matcha": 0,
      "taro-chocochips": 0,
      "vanila-regal-keju": 0,
      "vanilla-gojiberry": 0
    }
  },
  {
    "date": "2026-11-22",
    "sales": {
      "__onlineOrders": [
        {
          "id": "1795443211701",
          "note": "",
          "platform": "GrabFood",
          "received": 33480,
          "createdAt": "2026-11-23T14:13:31.701Z",
          "quantities": {
            "milo": 0,
            "oreo": 1,
            "coklat": 1,
            "durian": 0,
            "mangga": 0,
            "matcha": 0,
            "vanila": 0,
            "stroberi": 0,
            "blueberry": 0,
            "jagung-keju": 0,
            "avocado-oreo": 0,
            "vanilla-keju": 0,
            "lotus-biscoff": 1,
            "stroberi-matcha": 0,
            "taro-chocochips": 0,
            "vanila-regal-keju": 0,
            "vanilla-gojiberry": 0
          }
        },
        {
          "id": "1795443283773",
          "note": "",
          "platform": "GoFood",
          "received": 55355,
          "createdAt": "2026-11-23T14:14:43.773Z",
          "quantities": {
            "milo": 0,
            "oreo": 1,
            "coklat": 1,
            "durian": 0,
            "mangga": 0,
            "matcha": 0,
            "vanila": 0,
            "stroberi": 0,
            "blueberry": 0,
            "jagung-keju": 0,
            "avocado-oreo": 0,
            "vanilla-keju": 1,
            "lotus-biscoff": 1,
            "stroberi-matcha": 1,
            "taro-chocochips": 0,
            "vanila-regal-keju": 1,
            "vanilla-gojiberry": 0
          }
        },
        {
          "id": "1795443527671",
          "note": "",
          "platform": "ShopeeFood",
          "received": 303824,
          "createdAt": "2026-11-23T14:18:47.671Z",
          "quantities": {
            "milo": 4,
            "oreo": 4,
            "coklat": 5,
            "durian": 0,
            "mangga": 2,
            "matcha": 3,
            "vanila": 5,
            "stroberi": 5,
            "blueberry": 0,
            "jagung-keju": 1,
            "avocado-oreo": 1,
            "vanilla-keju": 0,
            "lotus-biscoff": 4,
            "stroberi-matcha": 0,
            "taro-chocochips": 0,
            "vanila-regal-keju": 2,
            "vanilla-gojiberry": 0
          }
        }
      ]
    }
  },
  {
    "date": "2026-11-23",
    "sales": {
      "milo": 0,
      "oreo": 1,
      "coklat": 0,
      "durian": 0,
      "mangga": 0,
      "matcha": 1,
      "vanila": 0,
      "stroberi": 0,
      "blueberry": 1,
      "jagung-keju": 0,
      "avocado-oreo": 0,
      "vanilla-keju": 0,
      "lotus-biscoff": 2,
      "__onlineOrders": [
        {
          "id": "1795443605629",
          "note": "blm potong iklan",
          "platform": "ShopeeFood",
          "received": 71586,
          "createdAt": "2026-11-23T14:20:05.629Z",
          "quantities": {
            "milo": 0,
            "oreo": 4,
            "coklat": 1,
            "durian": 0,
            "mangga": 0,
            "matcha": 1,
            "vanila": 1,
            "stroberi": 0,
            "blueberry": 0,
            "jagung-keju": 0,
            "avocado-oreo": 0,
            "vanilla-keju": 0,
            "lotus-biscoff": 0,
            "stroberi-matcha": 0,
            "taro-chocochips": 0,
            "vanila-regal-keju": 0,
            "vanilla-gojiberry": 1
          }
        },
        {
          "id": "1795443695896",
          "note": "",
          "platform": "GoFood",
          "received": 101320,
          "createdAt": "2026-11-23T14:21:35.896Z",
          "quantities": {
            "milo": 0,
            "oreo": 4,
            "coklat": 1,
            "durian": 0,
            "mangga": 0,
            "matcha": 0,
            "vanila": 0,
            "stroberi": 0,
            "blueberry": 0,
            "jagung-keju": 0,
            "avocado-oreo": 1,
            "vanilla-keju": 0,
            "lotus-biscoff": 1,
            "stroberi-matcha": 0,
            "taro-chocochips": 0,
            "vanila-regal-keju": 0,
            "vanilla-gojiberry": 1
          }
        }
      ],
      "stroberi-matcha": 0,
      "taro-chocochips": 0,
      "vanila-regal-keju": 0,
      "vanilla-gojiberry": 0
    }
  },
  {
    "date": "2026-11-24",
    "sales": {
      "__onlineOrders": [
        {
          "id": "1795533758702",
          "note": "",
          "platform": "GrabFood",
          "received": 34340,
          "createdAt": "2026-11-24T15:22:38.702Z",
          "quantities": {
            "milo": 1,
            "oreo": 1,
            "coklat": 0,
            "durian": 1,
            "mangga": 0,
            "matcha": 0,
            "vanila": 0,
            "stroberi": 0,
            "blueberry": 0,
            "jagung-keju": 0,
            "avocado-oreo": 0,
            "vanilla-keju": 0,
            "lotus-biscoff": 0,
            "stroberi-matcha": 0,
            "taro-chocochips": 0,
            "vanila-regal-keju": 0,
            "vanilla-gojiberry": 0
          }
        },
        {
          "id": "1795533919883",
          "note": "blm potong iklan",
          "platform": "ShopeeFood",
          "received": 64583,
          "createdAt": "2026-11-24T15:25:19.883Z",
          "quantities": {
            "milo": 0,
            "oreo": 3,
            "coklat": 2,
            "durian": 0,
            "mangga": 0,
            "matcha": 0,
            "vanila": 0,
            "stroberi": 1,
            "blueberry": 0,
            "jagung-keju": 0,
            "avocado-oreo": 0,
            "vanilla-keju": 0,
            "lotus-biscoff": 0,
            "stroberi-matcha": 0,
            "taro-chocochips": 1,
            "vanila-regal-keju": 0,
            "vanilla-gojiberry": 0
          }
        }
      ]
    }
  },
  {
    "date": "2026-11-25",
    "sales": {
      "milo": 2,
      "oreo": 0,
      "coklat": 0,
      "durian": 0,
      "mangga": 0,
      "matcha": 0,
      "vanila": 0,
      "stroberi": 0,
      "blueberry": 0,
      "jagung-keju": 0,
      "avocado-oreo": 0,
      "vanilla-keju": 1,
      "lotus-biscoff": 0,
      "__onlineOrders": [
        {
          "id": "1795705886151",
          "note": "",
          "platform": "GrabFood",
          "received": 79120,
          "createdAt": "2026-11-26T15:11:26.151Z",
          "quantities": {
            "milo": 1,
            "oreo": 1,
            "coklat": 2,
            "durian": 0,
            "mangga": 0,
            "matcha": 1,
            "vanila": 1,
            "stroberi": 0,
            "blueberry": 0,
            "jagung-keju": 0,
            "avocado-oreo": 0,
            "vanilla-keju": 1,
            "lotus-biscoff": 0,
            "stroberi-matcha": 0,
            "taro-chocochips": 0,
            "vanila-regal-keju": 0,
            "vanilla-gojiberry": 1
          }
        },
        {
          "id": "1795705998620",
          "note": "",
          "platform": "GoFood",
          "received": 31012,
          "createdAt": "2026-11-26T15:13:18.620Z",
          "quantities": {
            "milo": 0,
            "oreo": 0,
            "coklat": 0,
            "durian": 2,
            "mangga": 1,
            "matcha": 0,
            "vanila": 0,
            "stroberi": 0,
            "blueberry": 0,
            "jagung-keju": 0,
            "avocado-oreo": 0,
            "vanilla-keju": 0,
            "lotus-biscoff": 0,
            "stroberi-matcha": 0,
            "taro-chocochips": 0,
            "vanila-regal-keju": 0,
            "vanilla-gojiberry": 0
          }
        },
        {
          "id": "1795706148150",
          "note": "",
          "platform": "ShopeeFood",
          "received": 221529,
          "createdAt": "2026-11-26T15:15:48.150Z",
          "quantities": {
            "milo": 1,
            "oreo": 2,
            "coklat": 3,
            "durian": 4,
            "mangga": 1,
            "matcha": 2,
            "vanila": 5,
            "stroberi": 1,
            "blueberry": 0,
            "jagung-keju": 0,
            "avocado-oreo": 1,
            "vanilla-keju": 0,
            "lotus-biscoff": 2,
            "stroberi-matcha": 0,
            "taro-chocochips": 1,
            "vanila-regal-keju": 2,
            "vanilla-gojiberry": 0
          }
        }
      ],
      "stroberi-matcha": 0,
      "taro-chocochips": 0,
      "vanila-regal-keju": 0,
      "vanilla-gojiberry": 2
    }
  },
  {
    "date": "2026-11-26",
    "sales": {
      "__onlineOrders": [
        {
          "id": "1795705932595",
          "note": "",
          "platform": "GrabFood",
          "received": 50220,
          "createdAt": "2026-11-26T15:12:12.595Z",
          "quantities": {
            "milo": 0,
            "oreo": 0,
            "coklat": 0,
            "durian": 1,
            "mangga": 0,
            "matcha": 1,
            "vanila": 0,
            "stroberi": 0,
            "blueberry": 1,
            "jagung-keju": 0,
            "avocado-oreo": 1,
            "vanilla-keju": 0,
            "lotus-biscoff": 0,
            "stroberi-matcha": 0,
            "taro-chocochips": 0,
            "vanila-regal-keju": 0,
            "vanilla-gojiberry": 0
          }
        },
        {
          "id": "1795706231511",
          "note": "",
          "platform": "GoFood",
          "received": 123257,
          "createdAt": "2026-11-26T15:17:11.511Z",
          "quantities": {
            "milo": 0,
            "oreo": 2,
            "coklat": 4,
            "durian": 3,
            "mangga": 0,
            "matcha": 0,
            "vanila": 0,
            "stroberi": 1,
            "blueberry": 1,
            "jagung-keju": 0,
            "avocado-oreo": 0,
            "vanilla-keju": 0,
            "lotus-biscoff": 0,
            "stroberi-matcha": 0,
            "taro-chocochips": 0,
            "vanila-regal-keju": 0,
            "vanilla-gojiberry": 0
          }
        },
        {
          "id": "1795706466773",
          "note": "",
          "platform": "ShopeeFood",
          "received": 437310,
          "createdAt": "2026-11-26T15:21:06.773Z",
          "quantities": {
            "milo": 4,
            "oreo": 11,
            "coklat": 5,
            "durian": 0,
            "mangga": 3,
            "matcha": 6,
            "vanila": 8,
            "stroberi": 3,
            "blueberry": 1,
            "jagung-keju": 0,
            "avocado-oreo": 2,
            "vanilla-keju": 1,
            "lotus-biscoff": 0,
            "stroberi-matcha": 1,
            "taro-chocochips": 1,
            "vanila-regal-keju": 1,
            "vanilla-gojiberry": 1
          }
        }
      ]
    }
  },
  {
    "date": "2026-11-27",
    "sales": {
      "milo": 0,
      "oreo": 0,
      "coklat": 1,
      "durian": 1,
      "mangga": 1,
      "matcha": 0,
      "vanila": 0,
      "stroberi": 1,
      "blueberry": 0,
      "jagung-keju": 1,
      "avocado-oreo": 0,
      "vanilla-keju": 0,
      "lotus-biscoff": 0,
      "__onlineOrders": [
        {
          "id": "1795883840274",
          "note": "",
          "platform": "ShopeeFood",
          "received": 166147,
          "createdAt": "2026-11-28T16:37:20.274Z",
          "quantities": {
            "milo": 4,
            "oreo": 2,
            "coklat": 3,
            "durian": 1,
            "mangga": 1,
            "matcha": 3,
            "vanila": 2,
            "stroberi": 0,
            "blueberry": 2,
            "jagung-keju": 0,
            "avocado-oreo": 0,
            "vanilla-keju": 1,
            "lotus-biscoff": 0,
            "stroberi-matcha": 0,
            "taro-chocochips": 0,
            "vanila-regal-keju": 1,
            "vanilla-gojiberry": 0
          }
        }
      ],
      "stroberi-matcha": 0,
      "taro-chocochips": 0,
      "vanila-regal-keju": 0,
      "vanilla-gojiberry": 0
    }
  },
  {
    "date": "2026-11-28",
    "sales": {
      "milo": 5,
      "oreo": 2,
      "coklat": 0,
      "durian": 1,
      "mangga": 2,
      "matcha": 0,
      "vanila": 2,
      "stroberi": 3,
      "blueberry": 1,
      "jagung-keju": 1,
      "avocado-oreo": 0,
      "vanilla-keju": 3,
      "lotus-biscoff": 0,
      "__onlineOrders": [
        {
          "id": "1795884394170",
          "note": "",
          "platform": "GoFood",
          "received": 170288,
          "createdAt": "2026-11-28T16:46:34.170Z",
          "quantities": {
            "milo": 0,
            "oreo": 0,
            "coklat": 3,
            "durian": 2,
            "mangga": 0,
            "matcha": 0,
            "vanila": 3,
            "stroberi": 1,
            "blueberry": 0,
            "jagung-keju": 0,
            "avocado-oreo": 0,
            "vanilla-keju": 2,
            "lotus-biscoff": 0,
            "stroberi-matcha": 2,
            "taro-chocochips": 0,
            "vanila-regal-keju": 3,
            "vanilla-gojiberry": 0
          }
        },
        {
          "id": "1795884434018",
          "note": "blm potong iklan",
          "platform": "GoFood",
          "received": 34200,
          "createdAt": "2026-11-28T16:47:14.018Z",
          "quantities": {
            "milo": 0,
            "oreo": 0,
            "coklat": 0,
            "durian": 1,
            "mangga": 0,
            "matcha": 0,
            "vanila": 1,
            "stroberi": 0,
            "blueberry": 0,
            "jagung-keju": 0,
            "avocado-oreo": 0,
            "vanilla-keju": 1,
            "lotus-biscoff": 0,
            "stroberi-matcha": 0,
            "taro-chocochips": 0,
            "vanila-regal-keju": 0,
            "vanilla-gojiberry": 0
          }
        }
      ],
      "stroberi-matcha": 0,
      "taro-chocochips": 0,
      "vanila-regal-keju": 2,
      "vanilla-gojiberry": 1
    }
  },
  {
    "date": "2026-11-29",
    "sales": {
      "__onlineOrders": [
        {
          "id": "1796046622907",
          "note": "",
          "platform": "GrabFood",
          "received": 58520,
          "createdAt": "2026-11-30T13:50:22.907Z",
          "quantities": {
            "milo": 3,
            "oreo": 0,
            "coklat": 0,
            "durian": 0,
            "mangga": 0,
            "matcha": 0,
            "vanila": 2,
            "stroberi": 1,
            "blueberry": 0,
            "jagung-keju": 0,
            "avocado-oreo": 0,
            "vanilla-keju": 0,
            "lotus-biscoff": 0,
            "stroberi-matcha": 0,
            "taro-chocochips": 0,
            "vanila-regal-keju": 0,
            "vanilla-gojiberry": 0
          }
        },
        {
          "id": "1796046705046",
          "note": "",
          "platform": "GoFood",
          "received": 28467,
          "createdAt": "2026-11-30T13:51:45.046Z",
          "quantities": {
            "milo": 0,
            "oreo": 0,
            "coklat": 0,
            "durian": 1,
            "mangga": 0,
            "matcha": 0,
            "vanila": 0,
            "stroberi": 0,
            "blueberry": 0,
            "jagung-keju": 0,
            "avocado-oreo": 0,
            "vanilla-keju": 0,
            "lotus-biscoff": 0,
            "stroberi-matcha": 0,
            "taro-chocochips": 1,
            "vanila-regal-keju": 0,
            "vanilla-gojiberry": 0
          }
        },
        {
          "id": "1796046932737",
          "note": "termasuk yg ngasih bintang 1",
          "platform": "ShopeeFood",
          "received": 286611,
          "createdAt": "2026-11-30T13:55:32.737Z",
          "quantities": {
            "milo": 7,
            "oreo": 1,
            "coklat": 0,
            "durian": 2,
            "mangga": 0,
            "matcha": 0,
            "vanila": 5,
            "stroberi": 7,
            "blueberry": 1,
            "jagung-keju": 0,
            "avocado-oreo": 0,
            "vanilla-keju": 1,
            "lotus-biscoff": 0,
            "stroberi-matcha": 2,
            "taro-chocochips": 2,
            "vanila-regal-keju": 0,
            "vanilla-gojiberry": 4
          }
        }
      ]
    }
  },
  {
    "date": "2026-11-30",
    "sales": {
      "milo": 0,
      "oreo": 0,
      "coklat": 0,
      "durian": 0,
      "mangga": 0,
      "matcha": 2,
      "vanila": 3,
      "stroberi": 2,
      "blueberry": 0,
      "jagung-keju": 1,
      "avocado-oreo": 2,
      "vanilla-keju": 0,
      "lotus-biscoff": 0,
      "__onlineOrders": [
        {
          "id": "1796047504711",
          "note": "",
          "platform": "GrabFood",
          "received": 107320,
          "createdAt": "2026-11-30T14:05:04.711Z",
          "quantities": {
            "milo": 1,
            "oreo": 0,
            "coklat": 0,
            "durian": 0,
            "mangga": 0,
            "matcha": 1,
            "vanila": 2,
            "stroberi": 0,
            "blueberry": 0,
            "jagung-keju": 2,
            "avocado-oreo": 1,
            "vanilla-keju": 1,
            "lotus-biscoff": 0,
            "stroberi-matcha": 0,
            "taro-chocochips": 2,
            "vanila-regal-keju": 0,
            "vanilla-gojiberry": 0
          }
        }
      ],
      "stroberi-matcha": 0,
      "taro-chocochips": 1,
      "vanila-regal-keju": 1,
      "vanilla-gojiberry": 1
    }
  },
  {
    "date": "2026-12-01",
    "sales": {
      "__onlineOrders": [
        {
          "id": "1796219695754",
          "note": "",
          "platform": "GrabFood",
          "received": 22320,
          "createdAt": "2026-12-02T13:54:55.754Z",
          "quantities": {
            "milo": 0,
            "oreo": 0,
            "coklat": 0,
            "durian": 0,
            "mangga": 0,
            "matcha": 0,
            "vanila": 1,
            "stroberi": 0,
            "blueberry": 0,
            "jagung-keju": 0,
            "avocado-oreo": 0,
            "vanilla-keju": 1,
            "lotus-biscoff": 0,
            "stroberi-matcha": 0,
            "taro-chocochips": 0,
            "vanila-regal-keju": 0,
            "vanilla-gojiberry": 0
          }
        },
        {
          "id": "1796219749539",
          "note": "",
          "platform": "GoFood",
          "received": 52475,
          "createdAt": "2026-12-02T13:55:49.539Z",
          "quantities": {
            "milo": 0,
            "oreo": 0,
            "coklat": 0,
            "durian": 1,
            "mangga": 0,
            "matcha": 1,
            "vanila": 1,
            "stroberi": 2,
            "blueberry": 0,
            "jagung-keju": 0,
            "avocado-oreo": 0,
            "vanilla-keju": 0,
            "lotus-biscoff": 0,
            "stroberi-matcha": 0,
            "taro-chocochips": 0,
            "vanila-regal-keju": 0,
            "vanilla-gojiberry": 0
          }
        },
        {
          "id": "1796219919017",
          "note": "",
          "platform": "ShopeeFood",
          "received": 79744,
          "createdAt": "2026-12-02T13:58:39.017Z",
          "quantities": {
            "milo": 0,
            "oreo": 0,
            "coklat": 0,
            "durian": 2,
            "mangga": 1,
            "matcha": 0,
            "vanila": 1,
            "stroberi": 2,
            "blueberry": 1,
            "jagung-keju": 0,
            "avocado-oreo": 0,
            "vanilla-keju": 0,
            "lotus-biscoff": 0,
            "stroberi-matcha": 0,
            "taro-chocochips": 0,
            "vanila-regal-keju": 1,
            "vanilla-gojiberry": 2
          }
        }
      ]
    }
  },
  {
    "date": "2026-12-02",
    "sales": {
      "__onlineOrders": [
        {
          "id": "1796220043834",
          "note": "blm potong iklan",
          "platform": "ShopeeFood",
          "received": 14962,
          "createdAt": "2026-12-02T14:00:43.834Z",
          "quantities": {
            "milo": 0,
            "oreo": 0,
            "coklat": 0,
            "durian": 0,
            "mangga": 0,
            "matcha": 0,
            "vanila": 0,
            "stroberi": 0,
            "blueberry": 0,
            "jagung-keju": 1,
            "avocado-oreo": 0,
            "vanilla-keju": 0,
            "lotus-biscoff": 0,
            "stroberi-matcha": 0,
            "taro-chocochips": 0,
            "vanila-regal-keju": 0,
            "vanilla-gojiberry": 0
          }
        },
        {
          "id": "1796220194151",
          "note": "",
          "platform": "GoFood",
          "received": 45491,
          "createdAt": "2026-12-02T14:03:14.151Z",
          "quantities": {
            "milo": 0,
            "oreo": 0,
            "coklat": 0,
            "durian": 0,
            "mangga": 1,
            "matcha": 1,
            "vanila": 1,
            "stroberi": 1,
            "blueberry": 0,
            "jagung-keju": 0,
            "avocado-oreo": 0,
            "vanilla-keju": 0,
            "lotus-biscoff": 0,
            "stroberi-matcha": 0,
            "taro-chocochips": 0,
            "vanila-regal-keju": 0,
            "vanilla-gojiberry": 1
          }
        },
        {
          "id": "1796220225471",
          "note": "",
          "platform": "GrabFood",
          "received": 32340,
          "createdAt": "2026-12-02T14:03:45.471Z",
          "quantities": {
            "milo": 0,
            "oreo": 0,
            "coklat": 0,
            "durian": 0,
            "mangga": 0,
            "matcha": 1,
            "vanila": 1,
            "stroberi": 0,
            "blueberry": 0,
            "jagung-keju": 0,
            "avocado-oreo": 0,
            "vanilla-keju": 0,
            "lotus-biscoff": 0,
            "stroberi-matcha": 0,
            "taro-chocochips": 0,
            "vanila-regal-keju": 0,
            "vanilla-gojiberry": 1
          }
        }
      ]
    }
  },
  {
    "date": "2026-12-03",
    "sales": {
      "__onlineOrders": [
        {
          "id": "1796311998355",
          "note": "",
          "platform": "GoFood",
          "received": 20595,
          "createdAt": "2026-12-03T15:33:18.355Z",
          "quantities": {
            "milo": 0,
            "oreo": 0,
            "coklat": 0,
            "durian": 0,
            "mangga": 0,
            "matcha": 0,
            "vanila": 0,
            "stroberi": 0,
            "blueberry": 0,
            "jagung-keju": 0,
            "avocado-oreo": 0,
            "vanilla-keju": 0,
            "lotus-biscoff": 0,
            "stroberi-matcha": 1,
            "taro-chocochips": 0,
            "vanila-regal-keju": 1,
            "vanilla-gojiberry": 0
          }
        }
      ]
    }
  },
  {
    "date": "2026-12-04",
    "sales": {
      "__onlineOrders": [
        {
          "id": "1796564123683",
          "note": "",
          "platform": "ShopeeFood",
          "received": 78499,
          "createdAt": "2026-12-06T13:35:23.683Z",
          "quantities": {
            "milo": 0,
            "oreo": 0,
            "coklat": 0,
            "durian": 0,
            "mangga": 2,
            "matcha": 0,
            "vanila": 1,
            "stroberi": 1,
            "blueberry": 2,
            "jagung-keju": 0,
            "avocado-oreo": 0,
            "vanilla-keju": 0,
            "lotus-biscoff": 0,
            "stroberi-matcha": 0,
            "taro-chocochips": 0,
            "vanila-regal-keju": 0,
            "vanilla-gojiberry": 1
          }
        }
      ]
    }
  },
  {
    "date": "2026-12-05",
    "sales": {
      "__onlineOrders": [
        {
          "id": "1796564153755",
          "note": "",
          "platform": "ShopeeFood",
          "received": 55350,
          "createdAt": "2026-12-06T13:35:53.755Z",
          "quantities": {
            "milo": 0,
            "oreo": 0,
            "coklat": 0,
            "durian": 0,
            "mangga": 0,
            "matcha": 1,
            "vanila": 1,
            "stroberi": 0,
            "blueberry": 1,
            "jagung-keju": 0,
            "avocado-oreo": 1,
            "vanilla-keju": 0,
            "lotus-biscoff": 0,
            "stroberi-matcha": 0,
            "taro-chocochips": 0,
            "vanila-regal-keju": 0,
            "vanilla-gojiberry": 0
          }
        },
        {
          "id": "1796564223996",
          "note": "",
          "platform": "ShopeeFood",
          "received": 97828,
          "createdAt": "2026-12-06T13:37:03.996Z",
          "quantities": {
            "milo": 0,
            "oreo": 0,
            "coklat": 0,
            "durian": 0,
            "mangga": 1,
            "matcha": 0,
            "vanila": 0,
            "stroberi": 2,
            "blueberry": 2,
            "jagung-keju": 0,
            "avocado-oreo": 0,
            "vanilla-keju": 1,
            "lotus-biscoff": 0,
            "stroberi-matcha": 1,
            "taro-chocochips": 0,
            "vanila-regal-keju": 1,
            "vanilla-gojiberry": 0
          }
        }
      ]
    }
  },
  {
    "date": "2026-12-06",
    "sales": {
      "__onlineOrders": [
        {
          "id": "1796564333261",
          "note": "",
          "platform": "ShopeeFood",
          "received": 56662,
          "createdAt": "2026-12-06T13:38:53.261Z",
          "quantities": {
            "milo": 0,
            "oreo": 0,
            "coklat": 0,
            "durian": 0,
            "mangga": 0,
            "matcha": 0,
            "vanila": 1,
            "stroberi": 0,
            "blueberry": 0,
            "jagung-keju": 1,
            "avocado-oreo": 0,
            "vanilla-keju": 0,
            "lotus-biscoff": 0,
            "stroberi-matcha": 0,
            "taro-chocochips": 0,
            "vanila-regal-keju": 1,
            "vanilla-gojiberry": 1
          }
        },
        {
          "id": "1796564372257",
          "note": "",
          "platform": "GoFood",
          "received": 42177,
          "createdAt": "2026-12-06T13:39:32.257Z",
          "quantities": {
            "milo": 0,
            "oreo": 0,
            "coklat": 0,
            "durian": 0,
            "mangga": 0,
            "matcha": 0,
            "vanila": 0,
            "stroberi": 1,
            "blueberry": 0,
            "jagung-keju": 0,
            "avocado-oreo": 1,
            "vanilla-keju": 0,
            "lotus-biscoff": 0,
            "stroberi-matcha": 0,
            "taro-chocochips": 0,
            "vanila-regal-keju": 1,
            "vanilla-gojiberry": 0
          }
        },
        {
          "id": "1796564412586",
          "note": "",
          "platform": "GrabFood",
          "received": 44120,
          "createdAt": "2026-12-06T13:40:12.586Z",
          "quantities": {
            "milo": 0,
            "oreo": 0,
            "coklat": 0,
            "durian": 0,
            "mangga": 0,
            "matcha": 1,
            "vanila": 0,
            "stroberi": 0,
            "blueberry": 0,
            "jagung-keju": 0,
            "avocado-oreo": 1,
            "vanilla-keju": 2,
            "lotus-biscoff": 0,
            "stroberi-matcha": 0,
            "taro-chocochips": 0,
            "vanila-regal-keju": 0,
            "vanilla-gojiberry": 0
          }
        }
      ]
    }
  },
  {
    "date": "2026-12-07",
    "sales": {
      "milo": 0,
      "oreo": 0,
      "coklat": 0,
      "durian": 0,
      "mangga": 0,
      "matcha": 0,
      "vanila": 0,
      "stroberi": 0,
      "blueberry": 0,
      "jagung-keju": 0,
      "avocado-oreo": 0,
      "vanilla-keju": 0,
      "lotus-biscoff": 3,
      "__onlineOrders": [
        {
          "id": "1796745441124",
          "note": "",
          "platform": "GoFood",
          "received": 44031,
          "createdAt": "2026-12-08T15:57:21.124Z",
          "quantities": {
            "milo": 0,
            "oreo": 0,
            "coklat": 0,
            "durian": 0,
            "mangga": 0,
            "matcha": 0,
            "vanila": 0,
            "stroberi": 0,
            "blueberry": 0,
            "jagung-keju": 1,
            "avocado-oreo": 0,
            "vanilla-keju": 1,
            "lotus-biscoff": 1,
            "stroberi-matcha": 0,
            "taro-chocochips": 0,
            "vanila-regal-keju": 0,
            "vanilla-gojiberry": 1
          }
        }
      ],
      "stroberi-matcha": 0,
      "taro-chocochips": 0,
      "vanila-regal-keju": 0,
      "vanilla-gojiberry": 0
    }
  },
  {
    "date": "2026-12-08",
    "sales": {
      "__onlineOrders": [
        {
          "id": "1796745527324",
          "note": "",
          "platform": "GoFood",
          "received": 15604,
          "createdAt": "2026-12-08T15:58:47.324Z",
          "quantities": {
            "milo": 0,
            "oreo": 1,
            "coklat": 0,
            "durian": 0,
            "mangga": 1,
            "matcha": 0,
            "vanila": 0,
            "stroberi": 0,
            "blueberry": 0,
            "jagung-keju": 0,
            "avocado-oreo": 0,
            "vanilla-keju": 0,
            "lotus-biscoff": 0,
            "stroberi-matcha": 0,
            "taro-chocochips": 0,
            "vanila-regal-keju": 0,
            "vanilla-gojiberry": 0
          }
        },
        {
          "id": "1796745622592",
          "note": "",
          "platform": "ShopeeFood",
          "received": 95512,
          "createdAt": "2026-12-08T16:00:22.592Z",
          "quantities": {
            "milo": 0,
            "oreo": 1,
            "coklat": 1,
            "durian": 0,
            "mangga": 1,
            "matcha": 1,
            "vanila": 1,
            "stroberi": 2,
            "blueberry": 0,
            "jagung-keju": 0,
            "avocado-oreo": 0,
            "vanilla-keju": 1,
            "lotus-biscoff": 0,
            "stroberi-matcha": 0,
            "taro-chocochips": 0,
            "vanila-regal-keju": 0,
            "vanilla-gojiberry": 0
          }
        }
      ]
    }
  },
  {
    "date": "2026-12-09",
    "sales": {
      "__onlineOrders": [
        {
          "id": "1796976329408",
          "note": "",
          "platform": "GrabFood",
          "received": 45600,
          "createdAt": "2026-12-11T08:05:29.408Z",
          "quantities": {
            "milo": 0,
            "oreo": 2,
            "coklat": 2,
            "durian": 0,
            "mangga": 0,
            "matcha": 0,
            "vanila": 1,
            "stroberi": 0,
            "blueberry": 0,
            "jagung-keju": 0,
            "avocado-oreo": 0,
            "vanilla-keju": 0,
            "lotus-biscoff": 0,
            "stroberi-matcha": 0,
            "taro-chocochips": 0,
            "vanila-regal-keju": 0,
            "vanilla-gojiberry": 0
          }
        },
        {
          "id": "1796976368803",
          "note": "",
          "platform": "GoFood",
          "received": 17853,
          "createdAt": "2026-12-11T08:06:08.803Z",
          "quantities": {
            "milo": 0,
            "oreo": 0,
            "coklat": 0,
            "durian": 0,
            "mangga": 0,
            "matcha": 1,
            "vanila": 0,
            "stroberi": 0,
            "blueberry": 0,
            "jagung-keju": 0,
            "avocado-oreo": 0,
            "vanilla-keju": 0,
            "lotus-biscoff": 0,
            "stroberi-matcha": 0,
            "taro-chocochips": 0,
            "vanila-regal-keju": 0,
            "vanilla-gojiberry": 1
          }
        }
      ]
    }
  },
  {
    "date": "2026-12-10",
    "sales": {
      "milo": 1,
      "oreo": 0,
      "coklat": 1,
      "durian": 0,
      "mangga": 1,
      "matcha": 0,
      "vanila": 1,
      "stroberi": 1,
      "blueberry": 0,
      "jagung-keju": 0,
      "avocado-oreo": 0,
      "vanilla-keju": 0,
      "lotus-biscoff": 0,
      "__onlineOrders": [
        {
          "id": "1796976447704",
          "note": "",
          "platform": "GrabFood",
          "received": 13500,
          "createdAt": "2026-12-11T08:07:27.704Z",
          "quantities": {
            "milo": 0,
            "oreo": 0,
            "coklat": 0,
            "durian": 0,
            "mangga": 0,
            "matcha": 0,
            "vanila": 0,
            "stroberi": 0,
            "blueberry": 0,
            "jagung-keju": 0,
            "avocado-oreo": 0,
            "vanilla-keju": 1,
            "lotus-biscoff": 0,
            "stroberi-matcha": 0,
            "taro-chocochips": 0,
            "vanila-regal-keju": 0,
            "vanilla-gojiberry": 0
          }
        },
        {
          "id": "1796976512189",
          "note": "",
          "platform": "GoFood",
          "received": 54330,
          "createdAt": "2026-12-11T08:08:32.189Z",
          "quantities": {
            "milo": 1,
            "oreo": 0,
            "coklat": 0,
            "durian": 0,
            "mangga": 1,
            "matcha": 2,
            "vanila": 0,
            "stroberi": 0,
            "blueberry": 0,
            "jagung-keju": 0,
            "avocado-oreo": 0,
            "vanilla-keju": 0,
            "lotus-biscoff": 1,
            "stroberi-matcha": 0,
            "taro-chocochips": 0,
            "vanila-regal-keju": 0,
            "vanilla-gojiberry": 0
          }
        }
      ],
      "stroberi-matcha": 0,
      "taro-chocochips": 0,
      "vanila-regal-keju": 0,
      "vanilla-gojiberry": 0
    }
  }
];

const storedProducts = JSON.parse(localStorage.getItem("gabin_products") || "null") || [];
// Use requested stock baseline for a fresh migration, while keeping locally customized price/cost.
let products = DEFAULT_PRODUCTS.map(d => {
  const saved=storedProducts.find(p=>p.id===d.id)||{};
  return {...d,price:Number(saved.price??d.price),cost:Number(saved.cost??d.cost)};
});
// Merge the uploaded latest backup with local-only dates; the uploaded backup wins for matching dates.
const storedRecords = JSON.parse(localStorage.getItem("gabin_records") || "null") || [];
const initialRecordMap = new Map(SAMPLE.map(r=>[r.date,r]));
storedRecords.forEach(r=>{if(!initialRecordMap.has(r.date))initialRecordMap.set(r.date,r);});
let records = [...initialRecordMap.values()].sort((a,b)=>a.date.localeCompare(b.date));
const BACKUP_EXPENSES = [
  {
    "id": "1792831267009-779t0",
    "date": "2026-10-23",
    "note": "ocu dan tebu",
    "amount": 92000,
    "category": "Lainnya",
    "createdAt": "2026-10-24T08:41:07.009Z",
    "description": "beli makan"
  },
  {
    "id": "1792831290757-00xex",
    "date": "2026-10-23",
    "note": "bayar ae bca",
    "amount": 500000,
    "category": "Lainnya",
    "createdAt": "2026-10-24T08:41:30.757Z",
    "description": "bayar ae"
  },
  {
    "id": "1792996337400-im82g",
    "date": "2026-10-26",
    "note": "shopee",
    "amount": 34000,
    "category": "Operasional",
    "createdAt": "2026-10-26T06:32:17.401Z",
    "description": "stiker 3 design, 6 lembar"
  },
  {
    "id": "1793013349346-8xbgo",
    "date": "2026-10-26",
    "note": "",
    "amount": 300000,
    "category": "Lainnya",
    "createdAt": "2026-10-26T11:15:49.346Z",
    "description": "bayar paket mama"
  },
  {
    "id": "1793168902079-ubhxo",
    "date": "2026-10-28",
    "note": "shopee bel",
    "amount": 75000,
    "category": "Lainnya",
    "createdAt": "2026-10-28T06:28:22.079Z",
    "description": "beli bel"
  },
  {
    "id": "1793169468116-5fni1",
    "date": "2026-10-27",
    "note": "BLM DI TF DARI GRAB DAN SGHOPEE DAN CASH",
    "amount": 66357,
    "category": "Lainnya",
    "createdAt": "2026-10-28T06:37:48.116Z",
    "description": "BLM DI TF"
  },
  {
    "id": "1793202039023-cwmfb",
    "date": "2026-10-28",
    "note": "gopay",
    "amount": 21400,
    "category": "Lainnya",
    "createdAt": "2026-10-28T15:40:39.023Z",
    "description": "token 20k"
  },
  {
    "id": "1793253651848-trtrm",
    "date": "2026-10-29",
    "note": "",
    "amount": 82400,
    "category": "Lainnya",
    "createdAt": "2026-10-29T06:00:51.850Z",
    "description": "beli 2 susu dan 2 keju"
  },
  {
    "id": "1793281426071-doe2o",
    "date": "2026-10-29",
    "note": "",
    "amount": 61000,
    "category": "Lainnya",
    "createdAt": "2026-10-29T13:43:46.072Z",
    "description": "beli makan mie jebew"
  },
  {
    "id": "1793353552005-v0w5o",
    "date": "2026-10-30",
    "note": "",
    "amount": 190000,
    "category": "Lainnya",
    "createdAt": "2026-10-30T09:45:52.006Z",
    "description": "bayar paket mama lagii"
  },
  {
    "id": "1793368430191-uac4j",
    "date": "2026-10-30",
    "note": "",
    "amount": 56000,
    "category": "Lainnya",
    "createdAt": "2026-10-30T13:53:50.191Z",
    "description": "beli makan raihan"
  },
  {
    "id": "1793368460956-u6b1y",
    "date": "2026-10-30",
    "note": "",
    "amount": 25000,
    "category": "Lainnya",
    "createdAt": "2026-10-30T13:54:20.956Z",
    "description": "bayar ae ketemu purbaya"
  },
  {
    "id": "1793372088683-tjdfk",
    "date": "2026-10-30",
    "note": "",
    "amount": 1000,
    "category": "Lainnya",
    "createdAt": "2026-10-30T14:54:48.683Z",
    "description": "parkir raihan"
  },
  {
    "id": "1793372128227-51en6",
    "date": "2026-10-30",
    "note": "",
    "amount": 150000,
    "category": "Lainnya",
    "createdAt": "2026-10-30T14:55:28.227Z",
    "description": "bayar nasgor, galon, tf mama dll"
  },
  {
    "id": "1793435134157-b74rj",
    "date": "2026-10-31",
    "note": "",
    "amount": 20500,
    "category": "Bahan baku",
    "createdAt": "2026-10-31T08:25:34.158Z",
    "description": "beli susu 1"
  },
  {
    "id": "1793458605109-8wezg",
    "date": "2026-10-31",
    "note": "",
    "amount": 56000,
    "category": "Lainnya",
    "createdAt": "2026-10-31T14:56:45.109Z",
    "description": "beli makan mie aceh"
  },
  {
    "id": "1793461414612-qd56u",
    "date": "2026-10-31",
    "note": "",
    "amount": 21650,
    "category": "Lainnya",
    "createdAt": "2026-10-31T15:43:34.613Z",
    "description": "token"
  },
  {
    "id": "1793510646168-ac1km",
    "date": "2026-11-01",
    "note": "",
    "amount": 50000,
    "category": "Lainnya",
    "createdAt": "2026-11-01T05:24:06.168Z",
    "description": "beli tomat, cabe rawit, cabe merah"
  },
  {
    "id": "1793539510818-ytizs",
    "date": "2026-11-01",
    "note": "",
    "amount": 10000,
    "category": "Lainnya",
    "createdAt": "2026-11-01T13:25:10.818Z",
    "description": "bayar stiker benico"
  },
  {
    "id": "1794583891616-354jg",
    "date": "2026-11-13",
    "note": "",
    "amount": 35000,
    "category": "Lainnya",
    "createdAt": "2026-11-13T15:31:31.616Z",
    "description": "beli makan api sama acid"
  },
  {
    "id": "1794757950467-ibdd9",
    "date": "2026-11-15",
    "note": "",
    "amount": 250000,
    "category": "Bahan baku",
    "createdAt": "2026-11-15T15:52:30.467Z",
    "description": "susu 5, bubuk es krim 2, lotus"
  },
  {
    "id": "1794757991555-epvoq",
    "date": "2026-11-15",
    "note": "",
    "amount": 1,
    "category": "Lainnya",
    "createdAt": "2026-11-15T15:53:11.555Z",
    "description": "LUNAS BUAT BELI KULKAS"
  },
  {
    "id": "1795010912974-xodgz",
    "date": "2026-11-18",
    "note": "",
    "amount": 23000,
    "category": "Lainnya",
    "createdAt": "2026-11-18T14:08:32.974Z",
    "description": "beli mie aceh acid"
  },
  {
    "id": "1795010924703-zruh9",
    "date": "2026-11-18",
    "note": "",
    "amount": 13500,
    "category": "Lainnya",
    "createdAt": "2026-11-18T14:08:44.703Z",
    "description": "beli roti api pagi sarapan"
  },
  {
    "id": "1795013096464-z3epe",
    "date": "2026-11-18",
    "note": "",
    "amount": 691475,
    "category": "Bahan baku",
    "createdAt": "2026-11-18T14:44:56.464Z",
    "description": "bubuk eskrim coklat 2, alumunium foil, susu 4 biji, mangga, stiker, bubuk vanilla, bubuk stroberi, bubuk milo, bubuk matcha,"
  },
  {
    "id": "1795185386901-8qttn",
    "date": "2026-11-20",
    "note": "",
    "amount": 203000,
    "category": "Bahan baku",
    "createdAt": "2026-11-20T14:36:26.901Z",
    "description": "beli gabin 29 pcs"
  },
  {
    "id": "1795283026884-kr8dk",
    "date": "2026-11-21",
    "note": "",
    "amount": 1011159,
    "category": "Bahan baku",
    "createdAt": "2026-11-21T17:43:46.884Z",
    "description": "pop ice x5, plastik bungkus, bubuk milo, bubuk vanila keju, bubuk vanila, bubuk mangga, gabin 60pcs, susu x4, alumunium foil, plastik eskrim"
  },
  {
    "id": "1795283329055-ya85c",
    "date": "2026-11-21",
    "note": "",
    "amount": 657000,
    "category": "Bahan baku",
    "createdAt": "2026-11-21T17:48:49.055Z",
    "description": "susu x4 lagi, alumunium foil x2, oreo, bubuk vanilla, bubuk durian, bubuk vanilla, bubuk milo, matcha"
  },
  {
    "id": "1795443075440-2d1dz",
    "date": "2026-11-22",
    "note": "",
    "amount": 793000,
    "category": "Bahan baku",
    "createdAt": "2026-11-23T14:11:15.440Z",
    "description": "gabin 2dus, blueberry, susu x4, al foil, plastik, susu x4 lgi, milo"
  },
  {
    "id": "1795568921039-mbf6p",
    "date": "2026-11-25",
    "note": "",
    "amount": 20000,
    "category": "Lainnya",
    "createdAt": "2026-11-25T01:08:41.040Z",
    "description": "uang bayar tugas mulok"
  },
  {
    "id": "1795569027775-qgai4",
    "date": "2026-11-25",
    "note": "1 nya 7.000, karena pakai uang api jadi 7.000 aja gk 14.000",
    "amount": 7000,
    "category": "Lainnya",
    "createdAt": "2026-11-25T01:10:27.775Z",
    "description": "beli esim blibli 2, 1 gopay 1 dana. hitung yg gopay aja"
  },
  {
    "id": "1795588797105-ztaca",
    "date": "2026-11-25",
    "note": "",
    "amount": 33000,
    "category": "Lainnya",
    "createdAt": "2026-11-25T06:39:57.107Z",
    "description": "ikan bakar 2"
  },
  {
    "id": "1796046227897-99ss4",
    "date": "2026-11-30",
    "note": "",
    "amount": 5000,
    "category": "Lainnya",
    "createdAt": "2026-11-30T13:43:47.897Z",
    "description": "bayar comis be nico"
  },
  {
    "id": "1796307136652-ib0b4",
    "date": "2026-12-03",
    "note": "blm digantui",
    "amount": 48799,
    "category": "Bahan baku",
    "createdAt": "2026-12-03T14:12:16.652Z",
    "description": "beli wipecream buat desert"
  },
  {
    "id": "1796564474268-33zis",
    "date": "2026-12-06",
    "note": "blm diganti",
    "amount": 6000,
    "category": "Lainnya",
    "createdAt": "2026-12-06T13:41:14.268Z",
    "description": "isi angin ban motor"
  },
  {
    "id": "1796564499390-v07ls",
    "date": "2026-12-06",
    "note": "blm diganti",
    "amount": 38000,
    "category": "Lainnya",
    "createdAt": "2026-12-06T13:41:39.390Z",
    "description": "beli hisana 2 ayam 2 cabe"
  },
  {
    "id": "1796564513158-2fcex",
    "date": "2026-12-06",
    "note": "blm diganti",
    "amount": 15000,
    "category": "Lainnya",
    "createdAt": "2026-12-06T13:41:53.158Z",
    "description": "bakso gila"
  },
  {
    "id": "1796564522662-4c7ri",
    "date": "2026-12-06",
    "note": "blm diganti",
    "amount": 5000,
    "category": "Lainnya",
    "createdAt": "2026-12-06T13:42:02.662Z",
    "description": "comis benico"
  },
  {
    "id": "1796744724760-bubjm",
    "date": "2026-12-05",
    "note": "",
    "amount": 14100,
    "category": "Lainnya",
    "createdAt": "2026-12-08T15:45:24.760Z",
    "description": "indomaret beli pas cari etol"
  },
  {
    "id": "1796744792589-utet8",
    "date": "2026-12-06",
    "note": "",
    "amount": 30000,
    "category": "Lainnya",
    "createdAt": "2026-12-08T15:46:32.589Z",
    "description": "ikan ajo"
  },
  {
    "id": "1796744819101-arzz0",
    "date": "2026-12-07",
    "note": "",
    "amount": 250000,
    "category": "Lainnya",
    "createdAt": "2026-12-08T15:46:59.101Z",
    "description": "beli helm"
  },
  {
    "id": "1796744833084-587b5",
    "date": "2026-12-07",
    "note": "",
    "amount": 13212,
    "category": "Lainnya",
    "createdAt": "2026-12-08T15:47:13.085Z",
    "description": "ubi ungu"
  },
  {
    "id": "1796744859169-91y0x",
    "date": "2026-12-08",
    "note": "",
    "amount": 45000,
    "category": "Lainnya",
    "createdAt": "2026-12-08T15:47:39.169Z",
    "description": "makan padang ocu 2 orang"
  },
  {
    "id": "1796744870406-s9hof",
    "date": "2026-12-08",
    "note": "",
    "amount": 15000,
    "category": "Lainnya",
    "createdAt": "2026-12-08T15:47:50.406Z",
    "description": "geprek cendana api"
  },
  {
    "id": "1796744900998-5uk0y",
    "date": "2026-12-08",
    "note": "",
    "amount": 78200,
    "category": "Lainnya",
    "createdAt": "2026-12-08T15:48:20.998Z",
    "description": "indomaret milo 3,  telur 10, busa mandi"
  },
  {
    "id": "1796996193517-ir1sa",
    "date": "2026-12-11",
    "note": "",
    "amount": 41000,
    "category": "Bahan baku",
    "createdAt": "2026-12-11T13:36:33.517Z",
    "description": "stiker"
  },
  {
    "id": "1796996200869-3yuud",
    "date": "2026-12-11",
    "note": "",
    "amount": 85000,
    "category": "Bahan baku",
    "createdAt": "2026-12-11T13:36:40.869Z",
    "description": "durian"
  }
];
let expenses = mergeExpensesPreferPrimary(BACKUP_EXPENSES, JSON.parse(localStorage.getItem("gabin_expenses") || "null") || []);
let currentPeriod = "today";
let chart;

const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];
const money = n => "Rp" + Math.round(n||0).toLocaleString("id-ID");
const fmtDate = s => new Date(s+"T00:00:00").toLocaleDateString("id-ID",{day:"2-digit",month:"short",year:"numeric"});
const todayISO = () => { const d=new Date(); const z=n=>String(n).padStart(2,"0"); return `${d.getFullYear()}-${z(d.getMonth()+1)}-${z(d.getDate())}`; };
function save(){localStorage.setItem("gabin_products",JSON.stringify(products));localStorage.setItem("gabin_records",JSON.stringify(records));localStorage.setItem("gabin_expenses",JSON.stringify(expenses));}
function adjustStock(quantities, multiplier=-1){
  products.forEach(p=>{const q=Math.max(0,Number(quantities?.[p.id])||0);if(q){p.stock=Math.max(0,(Number(p.stock)||0)+(multiplier*q));}});
  save(); cloudSaveState(); renderProducts();
}
function regularSalesFor(record){const result={};products.forEach(p=>result[p.id]=Math.max(0,Number(record?.sales?.[p.id])||0));return result;}
function adjustStockDelta(oldQty,newQty){
  products.forEach(p=>{const delta=(Number(newQty?.[p.id])||0)-(Number(oldQty?.[p.id])||0);if(delta){p.stock=Math.max(0,(Number(p.stock)||0)-delta);}});
  save();cloudSaveState();renderProducts();
}
function calc(r){
  let sold=0,revenue=0,cost=0;
  products.forEach(p=>{const q=Number(r.sales?.[p.id]||0);sold+=q;revenue+=q*p.price;cost+=q*p.cost});
  getOnlineOrders(r).forEach(o=>products.forEach(p=>{const q=Number(o.quantities?.[p.id]||0);sold+=q;revenue+=q*p.price;cost+=q*p.cost;}));
  return {sold,revenue,cost,profit:revenue-cost};
}
function filteredRecords(){
  const t=$("#dashboardDate")?.value || todayISO();
  if(currentPeriod==="today") return records.filter(r=>r.date===t);
  if(currentPeriod==="month") return records.filter(r=>r.date.slice(0,7)===t.slice(0,7));
  return [...records];
}
function aggregate(rs){return rs.reduce((a,r)=>{const c=calc(r);a.sold+=c.sold;a.revenue+=c.revenue;a.cost+=c.cost;a.profit+=c.profit;return a},{sold:0,revenue:0,cost:0,profit:0});}
function renderStats(){
  const a=aggregate(filteredRecords());
  $("#statSold").textContent=a.sold.toLocaleString("id-ID");
  $("#statRevenue").textContent=money(a.revenue);
  $("#statCost").textContent=money(a.cost);
  $("#statProfit").textContent=money(a.profit);
  $("#marginLabel").textContent=`margin ${a.revenue?Math.round(a.profit/a.revenue*100):0}%`;
  $("#periodLabel").textContent=currentPeriod==="today"?"Hari Ini":currentPeriod==="month"?"Bulan Ini":"Semua Data";
}
function renderProductBars(){
  const totals={};products.forEach(p=>totals[p.id]=records.reduce((n,r)=>n+Number(r.sales?.[p.id]||0)+getOnlineOrders(r).reduce((s,o)=>s+Number(o.quantities?.[p.id]||0),0),0));
  const max=Math.max(1,...Object.values(totals));
  $("#productBars").innerHTML=products.map(p=>`<div class="bar-row"><span>${p.name}</span><div class="bar-track"><div class="bar-fill" style="width:${totals[p.id]/max*100}%"></div></div><b>${totals[p.id]}</b></div>`).join("");
}
function renderDailyTable(){
  const rs=[...records].sort((a,b)=>b.date.localeCompare(a.date)).slice(0,8);
  $("#dailyTable").innerHTML=rs.length?rs.map(r=>{const c=calc(r);return `<tr><td>${fmtDate(r.date)}</td><td>${c.sold} pcs</td><td class="money">${money(c.revenue)}</td><td>${money(c.cost)}</td><td class="profit-text">${money(c.profit)}</td></tr>`}).join(""):`<tr><td colspan="5">Belum ada data penjualan.</td></tr>`;
}
function renderChart(){
  const rs=[...records].sort((a,b)=>a.date.localeCompare(b.date)).slice(-14);
  const ctx=$("#profitChart");
  if(chart)chart.destroy();
  chart=new Chart(ctx,{type:"line",data:{labels:rs.map(r=>new Date(r.date+"T00:00:00").toLocaleDateString("id-ID",{day:"2-digit",month:"short"})),datasets:[{label:"Keuntungan",data:rs.map(r=>calc(r).profit),borderWidth:2,pointRadius:3,tension:.35,fill:false}]},options:{responsive:true,maintainAspectRatio:false,plugins:{legend:{display:false}},scales:{x:{grid:{display:false},ticks:{color:"#68717c",font:{size:9}}},y:{grid:{color:"rgba(120,130,140,.10)"},ticks:{color:"#68717c",font:{size:9},callback:v=>money(v)}}}}});
  $("#chartBadge").textContent=`${rs.length} hari`;
}
function renderHistory(){
  const q=($("#historySearch")?.value||"").toLowerCase();
  const rs=[...records].filter(r=>r.date.includes(q)).sort((a,b)=>b.date.localeCompare(a.date));
  $("#historyTable").innerHTML=rs.length?rs.map(r=>{const c=calc(r);return `<tr><td>${fmtDate(r.date)}</td><td>${c.sold} pcs</td><td>${money(c.revenue)}</td><td>${money(c.cost)}</td><td class="profit-text">${money(c.profit)}</td><td><button class="ghost-btn edit-record" data-date="${r.date}">Edit</button> <button class="danger-btn delete-record" data-date="${r.date}">Hapus</button></td></tr>`}).join(""):`<tr><td colspan="6">Tidak ada data.</td></tr>`;
}
function renderProducts(){
  $("#productsGrid").innerHTML=products.map(p=>`<div class="product-card"><div class="product-head"><div><div class="product-dot">${p.name[0]}</div></div><h3>${p.name}</h3><span class="stock-pill">Stok: ${Number(p.stock)||0}</span></div><div class="price-row"><label>Harga Jual<input type="number" data-product="${p.id}" data-field="price" value="${p.price}" min="0"></label><label>Modal / pcs<input type="number" data-product="${p.id}" data-field="cost" value="${p.cost}" min="0"></label><label class="stock-field">Stok tersedia<input type="number" data-product="${p.id}" data-field="stock" value="${Number(p.stock)||0}" min="0" step="1"></label></div><button class="ghost-btn product-save" data-save-product="${p.id}">Simpan Harga & Stok</button></div>`).join("");
  renderStockMessage();
}
function renderStockMessage(){
  const d=new Date();
  const hari=d.toLocaleDateString('id-ID',{weekday:'long'}).toUpperCase();
  const tanggal=d.toLocaleDateString('id-ID',{day:'2-digit',month:'long',year:'numeric'}).toUpperCase();
  const available=products.filter(p=>Number(p.stock)>0).map(p=>`- ${p.name}: ${p.stock} pcs`);
  const msg=`*${hari}, ${tanggal}*

Halo warga Pekanbaru! 🍦❤️
Ice cream gabin premium all variant cuma 10K aja! Tebal, creamy, dan cocok buat nemenin harimu 😋

Buka setiap hari jam 08.00–21.00
(Tersedia di: Grab, Gojek, Shopee)
Siap Antar 🚀

Berikut stock tersedia saat ini:
${available.length?available.join('\n'):'- Stok sedang kosong'}`;
  const el=document.querySelector('#stockMessage'); if(el)el.value=msg;
}

function renderInputs(date=todayISO(), values={}){
  $("#saleDate").value=date;
  $("#productInputs").innerHTML=products.map(p=>`<div class="product-input"><div><label>${p.name}</label><small>${money(p.price)} jual • ${money(p.cost)} modal</small></div><div class="qty-control"><button type="button" class="qty-btn minus" data-minus="${p.id}">−</button><input class="qty" type="number" min="0" step="1" value="${values[p.id]||0}" data-qty="${p.id}"><button type="button" class="qty-btn plus" data-plus="${p.id}">+</button></div></div>`).join("");
  updateFormSummary();
}
function updateFormSummary(){
  const r={sales:{}};$$("[data-qty]").forEach(i=>r.sales[i.dataset.qty]=Number(i.value)||0);
  const c=calc(r);$("#formSold").textContent=`${c.sold} pcs`;$("#formRevenue").textContent=money(c.revenue);$("#formCost").textContent=money(c.cost);$("#formProfit").textContent=money(c.profit);
}
function toast(msg){const t=$("#toast");t.textContent=msg;t.classList.add("show");setTimeout(()=>t.classList.remove("show"),2200)}
function go(section){
  $$(".section").forEach(s=>s.classList.remove("active"));$(`#section-${section}`).classList.add("active");
  $$(".nav-item").forEach(n=>n.classList.toggle("active",n.dataset.section===section));
  $("#pageTitle").textContent={dashboard:"Dashboard",sales:"Input Penjualan",online:"Penjualan Online",history:"Riwayat Penjualan",expenses:"Pengeluaran",products:"Produk & Harga",settings:"Pengaturan"}[section];
  $("#sidebar").classList.remove("open");
  if(section==="dashboard"){renderStats();renderProductBars();renderDailyTable();renderChart()}
}
function downloadJSON(){
  const blob=new Blob([JSON.stringify({products,records,expenses},null,2)],{type:"application/json"});
  const a=document.createElement("a");a.href=URL.createObjectURL(blob);a.download="backup-gabin-dashboard.json";a.click();URL.revokeObjectURL(a.href);
}
const SUPABASE_URL = "https://lzikpznqgiuxqlxhtenp.supabase.co";
const SUPABASE_ANON_KEY = "sb_publishable_jwFKQXrAmA19nLcloCrdZw_tD3vGkhr";
let cloud = null;
let cloudReady = false;
let cloudWriteQueue = Promise.resolve();
let lastCloudUpdatedAt = "";
let unsavedFormChanges = false;
const CLOUD_ENABLED = !SUPABASE_URL.includes("PASTE_") && !SUPABASE_ANON_KEY.includes("PASTE_");
function initCloud(){
  const el=$("#cloudStatus");
  if(!CLOUD_ENABLED||!window.supabase){if(el)el.innerHTML='<span class="status-dot"></span><span>Mode lokal — cloud belum dikonfigurasi</span>';return}
  cloud=window.supabase.createClient(SUPABASE_URL,SUPABASE_ANON_KEY);
  if(el)el.innerHTML='<span class="status-dot online"></span><span>Menghubungkan cloud…</span>';
}
function mergeRecordsPreferExisting(primary, secondary){
  const map=new Map((primary||[]).map(r=>[r.date,structuredCloneSafe(r)]));
  (secondary||[]).forEach(r=>{if(!map.has(r.date))map.set(r.date,structuredCloneSafe(r));});
  return [...map.values()].sort((a,b)=>a.date.localeCompare(b.date));
}
function mergeExpensesPreferPrimary(primary, secondary){
  const map=new Map();
  (primary||[]).forEach(e=>map.set(String(e.id||JSON.stringify(e)),structuredCloneSafe(e)));
  (secondary||[]).forEach(e=>{const key=String(e.id||JSON.stringify(e));if(!map.has(key))map.set(key,structuredCloneSafe(e));});
  return [...map.values()].sort((a,b)=>String(a.createdAt||a.date||"").localeCompare(String(b.createdAt||b.date||"")));
}
function structuredCloneSafe(value){return JSON.parse(JSON.stringify(value));}
async function cloudSaveState(){
  if(!cloud||!cloudReady)return;
  const payload={products:structuredCloneSafe(products),records:structuredCloneSafe(records),expenses:structuredCloneSafe(expenses)};
  const updatedAt=new Date().toISOString();
  cloudWriteQueue=cloudWriteQueue.then(async()=>{
    const {error}=await cloud.from("gabin_dashboard_state").upsert(
      {id:"main",state:payload,updated_at:updatedAt},{onConflict:"id"}
    );
    if(error)throw error;
    lastCloudUpdatedAt=updatedAt;
    const el=$("#cloudStatus");if(el)el.innerHTML='<span class="status-dot online"></span><span>Cloud tersinkron • '+new Date().toLocaleTimeString("id-ID",{hour:"2-digit",minute:"2-digit"})+'</span>';
  }).catch(e=>{
    console.warn("Cloud save:",e);
    const el=$("#cloudStatus");if(el)el.innerHTML='<span class="status-dot"></span><span>Gagal sync cloud — cek tabel gabin_dashboard_state</span>';
    toast("Data tersimpan di perangkat, tetapi cloud gagal disinkronkan");
  });
  return cloudWriteQueue;
}
async function cloudSaveRecord(_record){return cloudSaveState();}
async function cloudSaveProduct(_product){return cloudSaveState();}
async function cloudDeleteRecord(date){records=records.filter(r=>r.date!==date);save();return cloudSaveState();}
function normalizeProductNames(){
  // Keep the historic product ID, but force the corrected display label in local/cloud/imported state.
  products=products.map(p=>p.id==="vanila-regal-keju"?{...p,name:"Vanilla Regal"}:p);
}
async function cloudLoad(options={}){
  if(!cloud)return;
  let needsCloudMergeSave=false;
  const silent=!!options.silent;
  if(silent){
    if(unsavedFormChanges)return;
    const active=document.activeElement;
    if(active && (active.closest("#salesForm")||active.closest("#onlineForm")||active.closest("#productInputs")))return;
  }
  try{
    const {data:stateRow,error}=await cloud.from("gabin_dashboard_state").select("state,updated_at").eq("id","main").maybeSingle();
    if(error)throw error;
    if(stateRow&&stateRow.state){
      const cloudState=stateRow.state;
      products=Array.isArray(cloudState.products)&&cloudState.products.length
        ? DEFAULT_PRODUCTS.map(d=>({...d,...(cloudState.products.find(p=>p.id===d.id)||{})}))
        : products;
      normalizeProductNames();
      records=mergeRecordsPreferExisting(records,Array.isArray(cloudState.records)?cloudState.records:[]);
      expenses=mergeExpensesPreferPrimary(expenses,Array.isArray(cloudState.expenses)?cloudState.expenses:[]);
      lastCloudUpdatedAt=stateRow.updated_at||"";
      needsCloudMergeSave=JSON.stringify({products,records,expenses})!==JSON.stringify({
        products:cloudState.products||[],records:cloudState.records||[],expenses:cloudState.expenses||[]
      });
    } else {
      // First-time migration: bring forward the old two-table cloud data, merge it with this uploaded backup,
      // then save the complete app state to the new single table.
      let oldSales=[],oldInventory=[];
      try{
        const {data,error}=await cloud.from("gabin_daily_sales").select("*").order("date",{ascending:true});
        if(!error&&data)oldSales=data;
      }catch(e){console.warn("Legacy sales table not available",e);}
      try{
        const {data,error}=await cloud.from("gabin_inventory").select("*");
        if(!error&&data)oldInventory=data;
      }catch(e){console.warn("Legacy inventory table not available",e);}
      const localRecords=records;
      const legacyRecords=oldSales.map(row=>({date:row.date,sales:row.sales||{}}));
      records=mergeRecordsPreferExisting(localRecords,legacyRecords);
      if(oldInventory.length){
        products=products.map(p=>{const row=oldInventory.find(x=>x.id===p.id);return row?{...p,price:Number(row.price??p.price),cost:Number(row.cost??p.cost)}:p;});
      }
      cloudReady=true;
      await cloudSaveState();
      cloudReady=false;
    }
    save();
    cloudReady=true;
    if(needsCloudMergeSave) await cloudSaveState();
    renderStats();renderProductBars();renderDailyTable();renderChart();renderHistory();renderOnlineOrderList();renderProducts();
    if(!silent)renderAll();
    const el=$("#cloudStatus");if(el)el.innerHTML='<span class="status-dot online"></span><span>Cloud terhubung • satu tabel</span>';
  }catch(e){
    console.warn("Cloud load:",e);
    const el=$("#cloudStatus");if(el)el.innerHTML='<span class="status-dot"></span><span>Cloud gagal: jalankan SQL tabel baru</span>';
  }
}
function init(){
  initCloud();
  $("#todayLabel").textContent=new Date().toLocaleDateString("id-ID",{weekday:"short",day:"2-digit",month:"short",year:"numeric"});
  $("#dashboardDate").value=todayISO();$("#saleDate").value=todayISO();
  $$(".nav-item").forEach(n=>n.addEventListener("click",()=>go(n.dataset.section)));
  $$("[data-go]").forEach(b=>b.addEventListener("click",()=>go(b.dataset.go)));
  $("#mobileMenu").onclick=()=>$("#sidebar").classList.toggle("open");
  $$(".period").forEach(b=>b.onclick=()=>{$$(".period").forEach(x=>x.classList.remove("active"));b.classList.add("active");currentPeriod=b.dataset.period;renderStats()});
  $("#dashboardDate").onchange=renderStats;
  $("#salesForm").onsubmit=e=>{e.preventDefault();unsavedFormChanges=false;const date=$("#saleDate").value,sales={};$$("[data-qty]").forEach(i=>sales[i.dataset.qty]=Number(i.value)||0);const idx=records.findIndex(r=>r.date===date);const oldQty=idx>=0?regularSalesFor(records[idx]):{};if(idx>=0){const online=Array.isArray(records[idx].sales?.__onlineOrders)?records[idx].sales.__onlineOrders:[];records[idx].sales={...sales,__onlineOrders:online};}else records.push({date,sales});adjustStockDelta(oldQty,sales);save();cloudSaveRecord(records.find(r=>r.date===date));toast("Penjualan berhasil disimpan");renderStats();renderDailyTable();renderProductBars();renderChart();go("dashboard")};
  if(document.querySelector('#onlineDate'))document.querySelector('#onlineDate').value=todayISO();
  renderOnlineInputs();
  document.querySelector('#onlineProductInputs').addEventListener('input',updateOnlineSummary);
  document.querySelector('#onlineProductInputs').addEventListener('click',e=>{unsavedFormChanges=true;const id=e.target.dataset.onlinePlus||e.target.dataset.onlineMinus;if(!id)return;const input=document.querySelector(`[data-online-qty="${id}"]`);let n=Math.max(0,Number(input.value)||0);n=e.target.dataset.onlinePlus!==undefined?n+1:Math.max(0,n-1);input.value=n;updateOnlineSummary();});
  document.querySelector('#onlineReceived').addEventListener('input',updateOnlineSummary);
  document.querySelector('#onlineForm').addEventListener('input',()=>{unsavedFormChanges=true;});
  document.querySelector('#salesForm').addEventListener('input',()=>{unsavedFormChanges=true;});
  document.querySelector('#onlineForm').addEventListener('submit',async e=>{e.preventDefault();unsavedFormChanges=false;const date=document.querySelector('#onlineDate').value,quantities=onlineDraft();if(!products.some(p=>(quantities[p.id]||0)>0)){toast('Masukkan jumlah produk terlebih dahulu');return;}const received=Number(document.querySelector('#onlineReceived').value);if(!Number.isFinite(received)||received<0){toast('Nominal uang diterima tidak valid');return;}let rec=records.find(r=>r.date===date);if(!rec){rec={date,sales:{}};records.push(rec);}rec.sales=rec.sales||{};rec.sales.__onlineOrders=Array.isArray(rec.sales.__onlineOrders)?rec.sales.__onlineOrders:[];rec.sales.__onlineOrders.push({id:String(Date.now()),platform:document.querySelector('#onlinePlatform').value,quantities,received,note:document.querySelector('#onlineNote').value.trim(),createdAt:new Date().toISOString()});adjustStock(quantities,-1);save();await cloudSaveRecord(rec);document.querySelector('#onlineReceived').value='';document.querySelector('#onlineNote').value='';renderOnlineInputs();renderOnlineOrderList();renderStats();renderDailyTable();renderProductBars();renderChart();toast('Pesanan online disimpan');});

  $("#onlineOrderList").addEventListener("click", async e=>{
    const itemBtn=e.target.closest(".delete-online-item");
    if(itemBtn){
      const rec=records.find(r=>r.date===itemBtn.dataset.onlineDate);if(!rec)return;
      const orders=rec.sales?.__onlineOrders||[];
      const order=orders.find(o=>String(o.id)===String(itemBtn.dataset.onlineId));if(!order)return;
      const productId=itemBtn.dataset.onlineItem;
      const qty=Math.max(0,Number(order.quantities?.[productId])||0);
      if(!qty)return;
      const product=products.find(p=>p.id===productId);
      if(!confirm(`Hapus ${product?.name||productId} × ${qty} dari pesanan ini? Stok akan dikembalikan.`))return;
      products.forEach(p=>{if(p.id===productId)p.stock=(Number(p.stock)||0)+qty;});
      order.quantities[productId]=0;
      if(!products.some(p=>(Number(order.quantities?.[p.id])||0)>0)){
        rec.sales.__onlineOrders=orders.filter(o=>String(o.id)!==String(order.id));
      }
      save();await cloudSaveState();renderOnlineOrderList();renderProducts();renderStats();renderDailyTable();renderProductBars();renderChart();
      toast(`Item ${product?.name||productId} dihapus; stok dikembalikan`);return;
    }
    const btn=e.target.closest(".delete-online-order"); if(!btn)return;
    if(!confirm("Hapus riwayat pesanan online ini?"))return;
    const rec=records.find(r=>r.date===btn.dataset.onlineDate); if(!rec)return;
    const removed=(rec.sales.__onlineOrders||[]).find(o=>String(o.id)===String(btn.dataset.onlineId));
    if(removed)adjustStock(removed.quantities,+1);
    rec.sales.__onlineOrders=(rec.sales.__onlineOrders||[]).filter(o=>String(o.id)!==String(btn.dataset.onlineId));
    save(); await cloudSaveRecord(rec); renderOnlineOrderList(); renderStats(); renderDailyTable(); renderProductBars(); renderChart(); toast("Riwayat online dihapus");
  });
  $("#clearOnlineHistory").addEventListener("click", async ()=>{
    const count=records.reduce((n,r)=>n+(Array.isArray(r.sales?.__onlineOrders)?r.sales.__onlineOrders.length:0),0);
    if(!count){toast("Riwayat online masih kosong");return;}
    if(!confirm(`Hapus semua ${count} riwayat penjualan online? Penjualan reguler tetap aman.`))return;
    for(const rec of records){if(Array.isArray(rec.sales?.__onlineOrders)&&rec.sales.__onlineOrders.length){rec.sales.__onlineOrders.forEach(o=>adjustStock(o.quantities,+1));rec.sales.__onlineOrders=[];await cloudSaveRecord(rec);}}
    save();renderOnlineOrderList();renderStats();renderDailyTable();renderProductBars();renderChart();toast("Semua riwayat online dihapus");
  });
  document.querySelector('#expenseDate').value=todayISO();
  document.querySelector('#expenseForm').addEventListener('submit',async e=>{e.preventDefault();const amount=Number(document.querySelector('#expenseAmount').value);if(!Number.isFinite(amount)||amount<=0){toast('Masukkan jumlah pengeluaran yang valid');return;}expenses.push({id:String(Date.now())+'-'+Math.random().toString(36).slice(2,7),date:document.querySelector('#expenseDate').value,category:document.querySelector('#expenseCategory').value,description:document.querySelector('#expenseDescription').value.trim(),amount,note:document.querySelector('#expenseNote').value.trim(),createdAt:new Date().toISOString()});save();await cloudSaveState();document.querySelector('#expenseDescription').value='';document.querySelector('#expenseAmount').value='';document.querySelector('#expenseNote').value='';renderExpenses();toast('Pengeluaran berhasil disimpan');});
  document.querySelector('#expenseTable').addEventListener('click',async e=>{const btn=e.target.closest('.delete-expense');if(!btn)return;const item=expenses.find(x=>String(x.id)===String(btn.dataset.expenseId));if(!item)return;if(!confirm(`Hapus pengeluaran “${item.description}” sebesar ${money(item.amount)}?`))return;expenses=expenses.filter(x=>String(x.id)!==String(item.id));save();await cloudSaveState();renderExpenses();toast('Pengeluaran dihapus');});
  $("#productInputs").addEventListener("input",updateFormSummary);
  $("#productInputs").addEventListener("click",e=>{unsavedFormChanges=true;const id=e.target.dataset.plus||e.target.dataset.minus;if(!id)return;const input=$(`[data-qty="${id}"]`);let n=Math.max(0,Number(input.value)||0);if(e.target.dataset.plus!==undefined)n++;else n=Math.max(0,n-1);input.value=n;updateFormSummary()});
  $("#historySearch").oninput=renderHistory;
  $("#historyTable").addEventListener("click",e=>{const d=e.target.dataset.date;if(!d)return;if(e.target.classList.contains("delete-record")){if(confirm(`Hapus data ${fmtDate(d)}?`)){records=records.filter(r=>r.date!==d);save();cloudDeleteRecord(d);renderHistory();renderStats();renderDailyTable();renderChart();toast("Data dihapus")}}else if(e.target.classList.contains("edit-record")){const r=records.find(x=>x.date===d);renderInputs(d,r?.sales||{});go("sales")}});
  $("#productsGrid").addEventListener("input",()=>{unsavedFormChanges=true;});
  $("#productsGrid").addEventListener("click",e=>{const id=e.target.dataset.saveProduct;if(!id)return;unsavedFormChanges=false;const p=products.find(x=>x.id===id);const card=e.target.closest(".product-card");p.price=Number(card.querySelector('[data-field="price"]').value)||0;p.cost=Number(card.querySelector('[data-field="cost"]').value)||0;p.stock=Math.max(0,Number(card.querySelector('[data-field="stock"]').value)||0);save();cloudSaveProduct(p);renderInputs($("#saleDate").value);renderProducts();renderStats();renderChart();toast(`Harga ${p.name} diperbarui`)});
  $("#exportBtn").onclick=downloadJSON;$("#backupBtn").onclick=downloadJSON;
  $("#copyStockMessage").onclick=async()=>{try{await navigator.clipboard.writeText($("#stockMessage").value);toast("Format stok berhasil disalin")}catch{ $("#stockMessage").select();document.execCommand("copy");toast("Format stok disalin")}};
  $("#openWhatsAppChannel").onclick=()=>window.open("https://whatsapp.com/channel/0029VbE1LeZFi8xY7FVC2I1v/100","_blank");
  $("#clearBtn").onclick=async()=>{if(confirm("Hapus seluruh riwayat penjualan? Data tidak bisa dikembalikan kecuali dari backup.")){records=[];save();await cloudSaveState();renderHistory();renderStats();renderDailyTable();renderChart();toast("Semua data dihapus")}};
  $("#importInput").onchange=e=>{const f=e.target.files[0];if(!f)return;const rd=new FileReader();rd.onload=()=>{try{const d=JSON.parse(rd.result);if(!d.products||!d.records)throw Error();products=DEFAULT_PRODUCTS.map(p=>({...p,...(d.products.find(x=>x.id===p.id)||{})}));normalizeProductNames();records=d.records;expenses=Array.isArray(d.expenses)?d.expenses:expenses;save();renderAll();if(cloud){records.forEach(cloudSaveRecord);products.forEach(cloudSaveProduct)}toast("Backup berhasil diimpor")}catch{toast("File backup tidak valid")}};rd.readAsText(f)};
  $("#themeToggle").onclick=()=>{document.body.classList.toggle("light");localStorage.setItem("gabin_theme",document.body.classList.contains("light")?"light":"dark")};
  if(localStorage.getItem("gabin_theme")==="light")document.body.classList.add("light");
  renderAll();
  normalizeProductNames();
  cloudLoad();
  if(cloud) setInterval(()=>cloudLoad({silent:true}),30000);
}

function getOnlineOrders(record){return Array.isArray(record?.sales?.__onlineOrders)?record.sales.__onlineOrders:[];}
function escapeHTML(v){return String(v||'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));}
function onlineDraft(){const q={};document.querySelectorAll('#onlineProductInputs [data-online-qty]').forEach(i=>q[i.dataset.onlineQty]=Math.max(0,Number(i.value)||0));return q;}
function updateOnlineSummary(){const q=onlineDraft();let sold=0,value=0,cost=0;products.forEach(p=>{let n=q[p.id]||0;sold+=n;value+=n*p.price;cost+=n*p.cost;});document.querySelector('#onlineSold').textContent=sold+' pcs';document.querySelector('#onlineValue').textContent=money(value);document.querySelector('#onlineReceivedPreview').textContent=money(Number(document.querySelector('#onlineReceived').value)||0);document.querySelector('#onlineCost').textContent=money(cost);}
function renderOnlineInputs(){if(!document.querySelector('#onlineProductInputs'))return;document.querySelector('#onlineProductInputs').innerHTML=products.map(p=>`<div class="product-input"><div><label>${p.name}</label><small>${money(p.price)} jual • ${money(p.cost)} modal</small></div><div class="qty-control"><button type="button" class="qty-btn" data-online-minus="${p.id}">−</button><input class="qty" type="number" min="0" step="1" value="0" data-online-qty="${p.id}"><button type="button" class="qty-btn" data-online-plus="${p.id}">+</button></div></div>`).join('');updateOnlineSummary();}
function renderOnlineOrderList(){const root=document.querySelector('#onlineOrderList');if(!root)return;const list=[];[...records].forEach(r=>getOnlineOrders(r).forEach(o=>list.push({...o,date:r.date})));list.sort((a,b)=>(String(b.createdAt||b.date).localeCompare(String(a.createdAt||a.date))));const totalOnline=list.reduce((sum,o)=>sum+(Number(o.received)||0),0);const byDate={};list.forEach(o=>byDate[o.date]=(byDate[o.date]||0)+(Number(o.received)||0));const dailyEl=document.querySelector('#onlineDailyIncome');if(dailyEl){const end=new Date();end.setHours(0,0,0,0);const dates=Array.from({length:6},(_,i)=>{const day=new Date(end);day.setDate(end.getDate()-i);const z=n=>String(n).padStart(2,'0');return `${day.getFullYear()}-${z(day.getMonth()+1)}-${z(day.getDate())}`;});dailyEl.innerHTML='<h4>Penghasilan per Hari</h4>'+dates.map(d=>'<div class="online-income-row"><span>'+fmtDate(d)+(d===todayISO()?' · Hari ini':'')+'</span><b>'+money(byDate[d]||0)+'</b></div>').join('');}const totalEl=document.querySelector('#onlineTotalSales');if(totalEl)totalEl.textContent=money(totalOnline);const todayEl=document.querySelector('#onlineTodaySales');if(todayEl)todayEl.textContent=money(byDate[todayISO()]||0);root.innerHTML=list.slice(0,12).map(o=>{const count=products.reduce((s,p)=>s+(Number(o.quantities?.[p.id])||0),0);const detail=products.filter(p=>(Number(o.quantities?.[p.id])||0)>0).map(p=>`<span class="online-item-line">${escapeHTML(p.name)} × ${Number(o.quantities[p.id])}<button type="button" class="delete-online-item" title="Hapus ${escapeHTML(p.name)} dari pesanan" data-online-item="${p.id}" data-online-id="${escapeHTML(o.id)}" data-online-date="${o.date}">×</button></span>`).join(' ')||'Tidak ada item';return `<div class="online-order-card"><div class="online-order-head"><strong>${escapeHTML(o.platform)} · ${fmtDate(o.date)}</strong><button type="button" class="danger-btn delete-online-order" data-online-id="${escapeHTML(o.id)}" data-online-date="${o.date}">Hapus Pesanan</button></div><div class="online-item-list">${detail}</div><small>${count} pcs${o.note?' · '+escapeHTML(o.note):''}</small><div class="order-money">Diterima: ${money(o.received)}</div></div>`;}).join('')||'<p class="muted">Belum ada order online yang dicatat.</p>'; }


function renderExpenses(){
 const root=document.querySelector('#expenseTable'); if(!root)return;
 const rows=[...expenses].sort((a,b)=>b.date.localeCompare(a.date));
 root.innerHTML=rows.length?rows.map(x=>`<tr><td>${fmtDate(x.date)}</td><td>${escapeHTML(x.category||'Lainnya')}</td><td>${escapeHTML(x.description||'-')}</td><td>${escapeHTML(x.note||'-')}</td><td class="money">${money(x.amount)}</td><td><button type="button" class="danger-btn delete-expense" data-expense-id="${escapeHTML(x.id)}">Hapus</button></td></tr>`).join(''):'<tr><td colspan="6">Belum ada pengeluaran.</td></tr>';
 const total=expenses.reduce((n,x)=>n+(Number(x.amount)||0),0); const totalEl=document.querySelector('#expenseTotal'); if(totalEl)totalEl.textContent=money(total);
}

function renderAll(){renderStats();renderProductBars();renderDailyTable();renderChart();renderHistory();renderProducts();renderInputs();renderOnlineInputs();renderOnlineOrderList();renderExpenses();}
init();
