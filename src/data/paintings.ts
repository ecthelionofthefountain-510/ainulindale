/**
 * The big paintings, each with a sketch of itself: 48 pixels wide, blurred, and
 * small enough to travel inside the page, so there is something to see before the
 * painting has arrived. Make a new sketch when a painting changes.
 */
export const PAINTINGS = {
  world: {
    image: require('../../assets/world/world.webp') as number,
    sketch: 'data:image/webp;base64,UklGRgYBAABXRUJQVlA4IPoAAAAwBwCdASowACAAPwVwqlArpqOitVv4AXAgiWwAnTKEip/nKbgN/rnHu4IZ8BH4UHf8O9JOF2RWcyqgieobxwYwUkAA/o4jy4hIuazF+0G7J96fZulZ0Bw7NgGayUgAF3Ozccb9DdhHh/HU5XnJJDNcdzP8S0hdqBIp7LrGd7dwESo7fz64HeHtTxVIY+UkC/9GR2AfZCNNOdeeuQKlfgr7h6tKSpmXAWZMFVyW/NVdUhwhlmzDe1KFznhOxHc6xDMQcBc+zLexcJak9a60/gZSzJ0fe7hngJ/mMPfO4KoFFnV/LXKkCGKK7GH0gciWWbPERYgXQ0otwAAA',
  },
  middleEarth: {
    image: require('../../assets/middle-earth.webp') as number,
    sketch: 'data:image/webp;base64,UklGRqIBAABXRUJQVlA4IJYBAACQDACdASowAF8APs1SoE2npKMiOrzIAPAZiUAZCoAxzdKBKRv2LqlDG64o5vlj28T335KPQJiM1Ch/nAnTBLct4gd10aav/qYfPN7I+pOwa5cq4IxTKn/fP8YqpU9K3LNIR8RLfJQdTtu8Fe6uAP7txaK9Y0LrQTfXqb8NFfVcAxGwMSJ5aOpT5SRtatvTuAGICo88VKGYym6M7+ai9T5HSn04BUDJYiCsiarba3ABiibU4iT/W4vx0P4zFYwZJ27f63hqaL3K5lk/RxUTR3xBNEWeR0lN6oU0WrwWx+pm0nPubQTaQ3zp5R8sD/ZM5tXi8qzUc4iDFO1eDzq4ca3Ik1JXHOzhWJLfjjIAmNe1Ad1A252vZjW2Gfw1Ujx/N08NVStZMMhPwXGadspcXIClwO9/0dMVbWjsiV9w++sJkTujWBDEnGJArO5bYzh1W20s71ky1gs1/PMyT7TjnlFrjv5/yBJ5iDj3lXga/LsTBEupHoZt3ClenBKuIVDI+5y5aqchqicYDTgJ5IHFUWvsojg+YAAA',
  },
  beleriand: {
    image: require('../../assets/beleriand.webp') as number,
    sketch: 'data:image/webp;base64,UklGRkABAABXRUJQVlA4IDQBAACwCwCdASowADwAPuVgq02pJaQiMBVdUSAciWIAtvwO0FCUQn6dV4pmMYVU1tiCFK8qmbnypG0yb8q6eO5HiDwtl6ACHwxhoeNn6wpfX0QqqVOSzHR02LEyci7iqutUq6Jt64QsgAAA/si6x1bmhqXkG1Dzr68NG8Md/dLEDVKvMrfR64p4ODvQ+y5sYgxVf1F1Nd/hWQSIJOOQzZ0kh2gBUfJ+2DiCiFWyw7M8LO4/IqrJoXTvnXOJsNgVc5Cav6iLmZpbO5HfHlpb/1zNnaBgI21OUFlIDfRDWoxkPygyNWrGM/c14/iJ7GTTTcE6Lw5qKtjSQMeWDYIYjINuvZHBukly86C3kXWNLTjT7t6THFbcO7gTyWaw5/9R/uu18vBclp7PnM+mhYTIkMPhZgFYKiT4AA==',
  },
  aman: {
    image: require('../../assets/aman/aman.webp') as number,
    sketch: 'data:image/webp;base64,UklGRoQBAABXRUJQVlA4IHgBAACQCwCdASowAEAAPwVorlArpaSitVgMAXAgiWwAgjtMceNaUEslsaPyU9LHJMdxrRRmQ7TbF5JDFXy4J9/GQYeFCBBlRGu8XErUDAKuu/TJqloT7Ms+3HaPnDUmit+q7Kd4CA9sAAD+1xD+BOsIQljLUMJ0zZMwcg9//8X+8xubk8P1oQFI4E/q9Q81ErmKOCaP9u/VAeEZm5m+0heB8HEFRB60e8o3gEANBnKtTkteTOGsfd3EOXy5/NhYA4M5S4Mtmyqc+uttVFsQgYRdYL37hBoZRMb/P0fxvQGEh29eIaSTBYRox67Z/Y/gHafr4VxaPRNIjjZE5Nqw0poSHFMIJO5rYyJ3hIKbmRGWepHGO9wY3hgOp5XICBMht3FIKA02Usc5uWtXI7pi6/UAI/XMpPprCqesBjjkGwe8m0Nwy/1gcu6CbHgSiTCGUuu3sq8VYzJCYe46UELWmqO6knljve7q8MUTxnRnpmAFl4rfYL/dhIu4DAAA',
  },
  numenor: {
    image: require('../../assets/numenor/isle.webp') as number,
    sketch: 'data:image/webp;base64,UklGRqgBAABXRUJQVlA4IJwBAADQCwCdASowADwAPxF6sVMsJ6QirVZqSYAiCWwAnTmN1R5aDt31/3JoYdyo7YMYr7Ru/rJtpWktfheenVaNrv+JyJo9KUpQ0/bY2LLvIRNvr3FKmla09V/UOVK9V/jXJLfGoTj+tl50AP7XB7Cp+uZOyGbcQsI5yNp6uHDOP2txv7t05JlKguKWgRTilp8QtMEuy4sc5io5C7niRDFZ314rltoDoJU1JvMstltSwndtrn4x2JeUu1UzrAkITuSHLEX6AcJaG8AZl6h0Ec52KbPuJQmXmaBxm6rRK1Mi81+tndjwIRAT8Pddw81GQZgYhRKGVHJuHnL78x2i5BFUK1ru5UY49DUFP0EdSW7qSPEzovlIY3JxlrEFGvFDUMrh7iNk/GDmRL6KQzdYvBNFwr8RMWjt9kwuyc1x18Q3RdJPCoApS7FIQm3ftukoCSde3QoRq6O+pTsRiZRyQ9bdJY78Di+MpXjzI3xa/UTJpM9JgBOrQPqFjcd3cFnGm9P+6bkJG23o9SBB1BXaSlcXjWfg5lkJM6Ky6Y14aagA',
  },
  shire: {
    image: require('../../assets/scenes/bag-end.webp') as number,
    sketch: 'data:image/webp;base64,UklGRsIBAABXRUJQVlA4ILYBAADwDwCdASowAFYAPtFcok2oJaMiNxieYQAaCWMAw2gmwoq42GfVJfM52e8M+Qvi/Tf3kfg8R0eVM8MrdHOe8i6tHzVou3MmSwHxcUwE+q0xhlP61CD6+vhMK4DHwrz+C232eUuAWwwveNMMI5+onHp2nt6VAx3q+BtZrUiVFngSG/SpH75eBa7sAP7P9X0iFlAZn/yqXXrZsPvdJdmVLXB5IkoRZzpVVV+GXqAuoZIe70phwk99wdnTo9SOEPNMGFUmiHtb0gt+EbdP2hX/o1tqcq8mbn+Yc9pmHYeSQfzbGDPXEBw88WbUOh9lS3xMe/qIfa98vHo3iyVnG4UtkgVzMOOMtQscM9yMTXnVCtUSKpaz1sOH4fPULGYwzGLWsclNFAI44HjbBusJlKA/9u966XHeh1YSro9kb3uAlJTYDyOhofguDZB96IwMCDGSV8xL7E7nnUTazdAaC8pK3YQAYqGdLAxv2wHV3m6hGveGuXAkirqtdgjzAPoplNMnpd5j3kv8EKo7r4g2pe6RI+mdCSIMuY92neeA022IIDbMH4KFnQ/f0scE2E76X5h3iP9+IfMAAAA=',
  },
  rivendell: {
    image: require('../../assets/scenes/rivendell.webp') as number,
    sketch: 'data:image/webp;base64,UklGRsABAABXRUJQVlA4ILQBAADwDQCdASowAFYAPu1urlEppqQipzQMkTAdiWMAx6AFhg9gBWKW20Gs+XshpvoyajKdm5r9yvk0S3iG5camiJyvfxicvsVlS342iiVZrgQhMcyU2FT0tQ70oGpV7zJ1nUICfY548TZfA/nJ0oZ3r5ZQFsVF7wHGngAA/vXGRXvyM5t68VQswoMiWijoBcIE10/6aslKpB1EXujpTiSQamSB5VWSaJGyduDeTzlBNAnyw2mkwacSZvZFuNqBdxzyVFVk5yya/8GEVzATX3+LoJv1V4ZGlE6k/3gDJ+DqwauF+A1UDoKKOgq7GzubA5EN9prInf4i2hvyvKealekViKZFupIk/gdk1eLXL/ZzIoFKq3+PEwysA+scEjttGUfROqAPBoANlu9wARrp+GbRytYf4j11Zsr0Vmpq5pfXaKcZqef82ht3AdqcQljxvlRFyfpQr1DF1u5fyz/Llm5oVMaO8oiPbh5g/GeGsoWgy5TPF1Dh/8NLTVJnLkwFhzuBpjZkKi22P4Icqoaez1HrgskKUinoOnec2xutkHj7sLRIRfrHpMmH4fHUVQCamFQavAeoRFgA',
  },
  mordor: {
    image: require('../../assets/scenes/mordor.webp') as number,
    sketch: 'data:image/webp;base64,UklGRgABAABXRUJQVlA4IPQAAAAQCQCdASowAFYAPu1srVAppiQtqrgKqbAdiWMAzJRDNFfX9qrxdWTZipXqWIgP5Lr13TWczZek7nj28NaTeFVbpyJMMvdFc1nSFxjleFYtGgAA/vRlg+M3j5HcGdGcuCVvgoaPuBhZ/NvlT92S5n0QOUkeekn+sVVA31D6+Cg0lxYU76uCU4Ltd4mYNw2BAExH047DWgqXybhWQ3Wv061tgSvsw3fCTvF9Rc14CF00JP0fyMoqSWGInrTD5rbxYUF4LRev8t+LPb3vZf/jFWc8bBFzFNutWRbIak3W5uMKZQf9dVTZq94qm5HVU3bTVFOMYoAA',
  },
  minasTirith: {
    image: require('../../assets/scenes/minas-tirith.webp') as number,
    sketch: 'data:image/webp;base64,UklGRqgBAABXRUJQVlA4IJwBAAAwDwCdASowAFYAPu1mqE4ppaOiLjQNmTAdiUAXQQyRFo+87MSAfjqhcrvKiJphtaxnoXO+q0bYMpQmvjiPn0JIv84wVA1V2b5IQerdWNVNiIXM+ZNHM/KbWXNCCcxvEN4q7cnAAld+iwtmwY5L4v1e2ObUN2AY3lwlI1HtRQ+uFgGAAP7uj3/AUexac75HQhda/64vtclQnjcUNvbH5nPqcuBSaCTL7FV453QOSxlaY4up2sLJcy/TMVQsxzrdKzf5CqxB80JmiObFZHBBtzhy88p6vt+PNlRbwJdRGAJ4zcKOjWH+iA7opWT8AqubeMjXF6QQBniIFYtv3cwVOOPK+ZBZCpD8moQnX5LUmZ7Cgu8aE/54/hOo3hlIk0+DUcjeuOmkxNoKcKXoaSlS5yaEOgEcBdKR3j39egyn8545NwdbddYHvRqVJ3bY8B+f5R5WukDpNVcvqn+Ef7mk/HWFaNFovxlChtv03FM/P2DE+RgBlpux3HdgbrLySwczW0l7zdhRrN1G0wLdC6ykrl2At5Sb5PVw42TAAAAA',
  },
  moriaGate: {
    image: require('../../assets/moria/gate.webp') as number,
    sketch: 'data:image/webp;base64,UklGRiICAABXRUJQVlA4IBYCAACwDQCdASowAFYAPs1UokunpKMhtVaoAPAZiWcA0Q+yGx82MrDIDcpxFb6Vb6pT7I5pMF8/5SPJ9Wg5Lg19oSG/YGGjJFl3BRqcMT5NhDeSEizURmFFLWhuQBemAVfla04RjUx3QmWWftnNjYY3jWE4AF/rlOpAAP7dvVlDqR6dD2hcRGSXFQyRVk/AP+bEuHLDZTB5dQVpA+JdWl5hWGhBjOxY9sS8XUryVUfT1Y5lezSqVywXbJYgniDs+9Sq+vt5Ngdzbw2bWhBWH+ayYx16NS2YAW1NFYkGsZOPGYl8+Zp9y0TZOnKvqKage4rrweJZGggU9uZwkrQlgxsihbAo6vzgK3ockLTQlpC6FUCRVKEWy7oBfAt7kLsUbzBHWcIuCL+5/F1hoPiFnIBYhejIHMDmoHqCsTlOqo5qzby/SXJQOEdPuS3YydTj95iPS2sgv6jFsl6DJkLamBaZTa/CWSiShzh3OEu9FFoiXyIvYabJWtz6sfjnqkBVb/o3CpJa2nWZEtyBYxr1lbKExA8X8jmeI7COwhDuKg8j+gDU2EYYZylAPI/k7HYFM0cHZX6cv7IvRdGmoaKDWC2wRcEydeyb4qvFg09OQvwme1on7IYnQW5UpW/J2t0olYQssu+atNAQ8bPfUNkkZzl/U0KP8qsieFqiRzchAZDeqPhAM3XWpIHXSAi8jIlbfl3goaEgI8VAAAA=',
  },
  moriaHall: {
    image: require('../../assets/moria/hall.webp') as number,
    sketch: 'data:image/webp;base64,UklGRs4BAABXRUJQVlA4IMIBAAAwDQCdASowAFYAPsFUnUunpSKhs5uckPAYCWcAz5invfOf8OCdDlo5xHT5b17Q84DpL5HwRtjMUlysSJazKfr6tA/oHYgiXwAqxleOd29nyOQSE7m/QjupEGPKafRartMrZSJ6UDydE68OZXSnAKcgM/AA/vNTLw0VcEI/lR7OV5j+MIkC0RM+TNm4h0/XmGtifBzKWSJa2PXaZsx47FFjxErhc1Ngzk75Zxsl+0mhBgVMigFenAjO1E6mfdiAy9ZYFUvJZtRWlKFYL/6P8I8WTieY5Zw0DpTTm77fZA85fw4iLg737uoXKAbxn/qv3EINwOgqJgAUEcwLyEKvMIojchNbIoHLWFordkBy+e5e1LhNhBGdDvq+rwuhdf25YuVXWoopoFKQUvgIToEEIZYl7vi8MFq2hS6Xb9wXS6ciVQsm3e06rO1sBiftYi9a08gvE9u+B95pCIDqZ/vzSSFFi9CM3T2/aOnbsmtgRAwXzN8eMeRz5cAOomUremVeI2BgX96vD779RRZfGVjGs+mG8xd5RPGFrDQ3geBuP/mABS2D8X0IUwYcr8OxQLUgKHT8a7+kf4W3Mx/tM6c2SILdIAA=',
  },
  lamps: {
    image: require('../../assets/lamps/raw.webp') as number,
    sketch: 'data:image/webp;base64,UklGRqgBAABXRUJQVlA4IJwBAADQDACdASowAEAAPu1oqk8ppiOiKrgM+TAdiWoAqScmA3EyMxv26wnrgVR2ZJEM1ZqPiKMz3aeugoeSlAh015RS+fas3TCa4iQSNRf41CpHNQXbL5zEhvoMdwkTHvlOnJpBeBG2NWMnyjfD6JKFckAA/siunL0kTvO2OdxomYc+9Its4ad03KbHLnbdZdx+jtvvQlt1kE5dNLwQQPEE0Hr7zz4KCJ3t7CrCbG6Auz0164yItH/6cdrkX1wlPiJv0sBVRSrwBtaSspdf2vjZhMS8vQkcyxi3sYWDWW3GMVMlMJhqvdEdB8ffmR6zD1T1zNY/lTbJJzTI/341ki3T6I4iaVcSjyxUXJ9Op1pQDq4Ve8QWAdHoto2SRmJD1l3j9wAChYP6SpIiAv0yuaKGs2cb/dBrCySMLXJYH+4JPWIMHtPReKJFzoKYIi5Y/fILGCxjIx9iJpvdZ+nYtYjPgF7uQiP/9iUMeQ4VfSbwOeURWXeKh3+Xlh23vOp6Z1XWuxFlqFcm69VEFWGEeREQdxOgcqOPj5rfM3cA4AAA',
  },
  awakening: {
    image: require('../../assets/awakening/east.webp') as number,
    sketch: 'data:image/webp;base64,UklGRrgBAABXRUJQVlA4IKwBAADwCACdASowAB4APu1mqU6ppaOiMBqoATAdiWYAsR9y6TTRIo0c6Eg1pjiGw4lRa/lsiZSSniZnVbzrV+8frG7vKzba8tt2vUk/Ry67QNx5AAD84qzcNZlsDe/rplKA2E7vRURk/wnBuYoxH8kWXzMu8eq0auwr/q4CcbWlKxiqT9FiYQjGd4qCiGSXk+f+RWpi+E1Bc69M/ez/xG/93Az63JqmVYuuVRYjvsUH16xaSweU8eKHRQb0/fRMdNnTIJ32PQ/NpGBH8WLmPpqilVgMGfhqCsHr3wogM4BjLMLy2AEkv42jSwfYR+hKRoVQoplBhJvRBrKy08mJ7pFBVfnSLcnMNynUj5sOmbszkll2NE9ioiNAKj4T4Dnjg9Tvo1eNPIBTKcIsJWmPyaS/Tvoh96zVhkCOpqNG5nD1PNg0jvyBi6HLoAyfAeG2+ISq9EgvmUFrghAExpN1mFo9RaP5NMuNUCzrvId6f49Jcy6fWhtlztevlD3mKeh12SM8gv9FORibh4bG38nv6+lvMWI1vikVGeC9uYIJLbbYXtJ6vpeVevb60OW68e/AAA==',
  },
  rings: {
    image: require('../../assets/rings/middle-earth.webp') as number,
    sketch: 'data:image/webp;base64,UklGRqgBAABXRUJQVlA4IJwBAACwCQCdASowAB4APtFOoE2oJCMiOrzIAQAaCWoAsR88gZygXbA1p/Wu3eWjpWWjP8WLp1zjTPrjnGwu6uZ7F2/tTfb71eHf4Kdkk2K91oT2g3NxRunAAAD84qiWujAT7WHf3mOnUGO1C5mj0eoy0OaJeaprdHOH64b8ISkhQ1HwmilZBAUPeFb+XKt0S6IL8ALDlxNQI0b3t0MEnIV1VxZgE+cEKRkoQwTb+0DXBuYS6WOwVdZTTuHzwxLaNImsqGHC9Cv5W+Iz6KSprpuJwnE4j3m4lrUYTQ0rwZLraUgwrHhYtQSYDsCAYMRL7LMfUmhIiZBDV842xHTOoGVqBRb3XSTVR6O2BQXug+s5su/4i0uaEFwlBU6pFckZ25yXfTD/GZ6E7D7/now4NvEfwzQ1e1qFI8U9VN2kSryWGSAhqwGzxKEcE4b+9/wjn01J+HuzQawdDcbL5iw9Le+b6hndla9jwmeypfRjl+dyxpjMADTycYn3gk/7nYi7tIHs4JgWp0WKTAHm+MjgRikd1+Kd1cg0H8kg9cpUoAAA',
  },
} satisfies Record<string, Painted>;

export interface Painted {
  image: number;
  sketch: string;
}
