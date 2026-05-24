const LEVELS = [
  {
    id: 1, name: 'Clásico', speedMultiplier: 1.0,
    layout: [
      ['red','red','red','red','red','red','red','red','red','red'],
      ['hotpink','hotpink','hotpink','hotpink','hotpink','hotpink','hotpink','hotpink','hotpink','hotpink'],
      ['magenta','magenta','magenta','magenta','magenta','magenta','magenta','magenta','magenta','magenta'],
      ['cyan','cyan','cyan','cyan','cyan','cyan','cyan','cyan','cyan','cyan'],
      ['yellow','yellow','yellow','yellow','yellow','yellow','yellow','yellow','yellow','yellow'],
      ['green','green','green','green','green','green','green','green','green','green'],
    ],
  },
  {
    id: 2, name: 'Pirámide', speedMultiplier: 1.1,
    layout: [
      [null,null,null,null,'red','red',null,null,null,null],
      [null,null,null,'hotpink','hotpink','hotpink','hotpink',null,null,null],
      [null,null,'yellow','yellow','yellow','yellow','yellow','yellow',null,null],
      [null,'cyan','cyan','cyan','cyan','cyan','cyan','cyan','cyan',null],
      ['green','green','green','green','green','green','green','green','green','green'],
    ],
  },
  {
    id: 3, name: 'Tablero', speedMultiplier: 1.21,
    layout: [
      ['red',null,'red',null,'red',null,'red',null,'red',null],
      [null,'hotpink',null,'hotpink',null,'hotpink',null,'hotpink',null,'hotpink'],
      ['magenta',null,'magenta',null,'magenta',null,'magenta',null,'magenta',null],
      [null,'cyan',null,'cyan',null,'cyan',null,'cyan',null,'cyan'],
      ['yellow',null,'yellow',null,'yellow',null,'yellow',null,'yellow',null],
      [null,'green',null,'green',null,'green',null,'green',null,'green'],
    ],
  },
  {
    id: 4, name: 'Diamante', speedMultiplier: 1.331,
    layout: [
      [null,null,null,null,'red','red',null,null,null,null],
      [null,null,null,'hotpink','hotpink','hotpink','hotpink',null,null,null],
      [null,null,'yellow','yellow','yellow','yellow','yellow','yellow',null,null],
      [null,'cyan','cyan','cyan','cyan','cyan','cyan','cyan','cyan',null],
      [null,null,'magenta','magenta','magenta','magenta','magenta','magenta',null,null],
      [null,null,null,'green','green','green','green',null,null,null],
      [null,null,null,null,'gray','gray',null,null,null,null],
    ],
  },
  {
    id: 5, name: 'Fortaleza', speedMultiplier: 1.4641,
    layout: [
      ['red','red','red','red','red','red','red','red','red','red'],
      ['hotpink',null,null,null,null,null,null,null,null,'hotpink'],
      ['hotpink',null,'cyan','cyan','cyan','cyan','cyan','cyan',null,'hotpink'],
      ['hotpink',null,'cyan',null,null,null,null,'cyan',null,'hotpink'],
      ['hotpink',null,'cyan','yellow','yellow','yellow','yellow','cyan',null,'hotpink'],
      ['hotpink',null,null,null,null,null,null,null,null,'hotpink'],
      ['green','green','green','green','green','green','green','green','green','green'],
    ],
  },
];
