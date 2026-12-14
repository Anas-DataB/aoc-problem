const path = "R75,D30,R83,U83,L12,D49,R71,U7,L7".split(",");
const up = (point, mag) => ({ x: point.x, y: point.y + mag });
const down = (point, mag) => ({ x: point.x, y: point.y - mag });
const left = (point, mag) => ({ x: point.x - mag, y: point.y });
const right = (point, mag) => ({ x: point.x + mag, y: point.y });
const go = {
    U: up,
    D: down,
    R: right,
    L: left,
};
const getPath = (path) => {
    const point = [{ x: 0, y: 0 }];
    for (const pathInst of path) {
        const dir = pathInst.slice(0, 1);
        const mag = Number(pathInst.slice(1));
        const nextPoint = go[dir](point.at(-1), mag);
        point.push(nextPoint);
    }
    return point;
};

const isInRangeX = (p1, p2, p3) => {
    return p2.x < p1.x && p1.x > p3.x;
};

const isInRange = (p1, p2, p3) => {
    return p2 < p1 && p1 > p3;
};

const wireIntersect = (p1, p2, p3, p4) => {
    return (
        isInRange(p1.x, p3.x, p4.x) &&
        isInRange(p2.x, p3.x, p4.x) &&
        isInRange(p3.y, p1.y, p2.y)
    );
};

const isIntersecting = (wire1, wire2) => {
    const [p1, p2] = wire1;
    const [p3, p4] = wire2;
    return wireIntersect(p1, p2, p3, p4) || wireIntersect(p3, p4, p1, p2);
};

const getIntersectY = (m, x2, y2) => (x) => m * (x2 - x) - y2;
const getIntersectionsPoint = (wire1, wire2) => {
    const [p1, p2] = wire1;
    const [p3, p4] = wire2;
    const m1 = (p2.y - p1.y) / (p2.x - p1.x);
    const m2 = (p3.y - p4.y) / (p3.x - p4.x);
    const y = getIntersectY(m1);
};

const getIntersections = (path1, path2) => {
    const intersections = [];
    for (const path1Root of path1) {
        for (const path2Root of path2) {
            if (isIntersecting(path1Root, path2Root)) {
                intersections.push(getIntersectionsPoint(path1Root, path2Root));
            }
        }
    }
};

console.log(getPath(path1));
console.log(getPath(path2));
