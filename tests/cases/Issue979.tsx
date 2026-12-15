export const always = <const T,>(value: T) => {
    return () => value;
};
export const constrained = <const T extends object>(value: T) => value;
const jsxNotArrow = <Widget extendsFoo="bar" />;
const jsxDollar = <Widget extends$="bar" />;
const jsxDash = <Widget extends-foo="bar" />;
const jsxDashNum = <Widget extends-1="yes" />;
const jsxDashNumBool = <Widget extends-1 />;
const jsxDashNumChild = <Widget extends-1>child</Widget>;
const jsxDashNumAttr = <Widget extends-1 foo="bar" />;
const jsxNamespace = <Widget extends:foo="bar" />;
const jsxSelfClosing = <const data extends   />;
