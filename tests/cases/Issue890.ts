class C {
    A() {
        return foo(bar, <
            a
        >{ v: "a string" });
    }

    B() {
        return 101;
    }
}

const f = foo(bar, <
    T
>(x: T) => x);
const g = foo(bar, <
    T,
>
(x: T) => x);
