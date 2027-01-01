// @onlyOwnGrammar - type parameters of arrow

const x = <a extends b> ( args:a ):a => {
  return args;
}

const x = <a>
( args:a ):a => {
  return args;
}

const x = <a extends b>
( args:a ):a => {
  return args;
}

const echo = <T extends number>(a
) => {
  return a;
};

const nested = <T extends Array<string>>(a
) => {
  return a;
};

const condCast = <T extends number ? string : boolean>(a);