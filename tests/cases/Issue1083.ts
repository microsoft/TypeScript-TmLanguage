class Thing { get size() { return 1; } run() {} }
class Compact { constructor(){}run(){} }
class Gap { get x(){}/* gap */value = 1; }
class AdjacentCtor { get x(){}constructor(){} }
class AdjacentField { get x() { return 1; } y = 2; }
class CompactField { get x(){}y = 2; }
class CompactNames { a(){}0(value: number){}"m2"(){}[k](){} }
const after = 1;
