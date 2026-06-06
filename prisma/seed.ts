import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

const questions = [
  ["Algebra", "Partial fractions", "Express (7x - 1) / ((x + 1)(2x - 3)) in partial fractions, stating any restrictions on x.", "Core", 2024, "9709/32", ["partial fractions", "linear factors", "restrictions"]],
  ["Algebra", "Binomial expansion", "Find the first four terms in the expansion of (1 - 2x)^(-1/2), in ascending powers of x, stating the range of validity.", "Advanced", 2023, "9709/33", ["binomial series", "negative fractional power", "validity"]],
  ["Functions", "Composite functions", "The functions f and g are defined by f(x)=ln(x+2) and g(x)=x^2-1. Find fg(x) and state its domain.", "Core", 2022, "9709/31", ["composition", "domain", "logarithm"]],
  ["Functions", "Inverse functions", "A one-one function f is defined by f(x)=4+e^(2x-1). Find f^{-1}(x) and its range.", "Core", 2024, "9709/32", ["inverse", "exponential", "range"]],
  ["Series", "Maclaurin series", "Use the Maclaurin expansion of ln(1+x) to find the first three non-zero terms of ln(1+3x), stating the range of values of x.", "Advanced", 2023, "9709/33", ["Maclaurin", "substitution", "validity"]],
  ["Differential Equations", "First-order linear equations", "Solve dy/dx + 3y = 6e^(-x), given that y=2 when x=0.", "Advanced", 2022, "9709/32", ["integrating factor", "initial condition", "linear differential equation"]],
  ["Differential Equations", "Second-order equations", "Find the general solution of d²y/dx² - 5dy/dx + 6y = 0.", "Advanced", 2021, "9709/33", ["auxiliary equation", "complementary function", "second-order DE"]],
  ["Integration", "Integration by parts", "Use integration by parts to find ∫ x ln x dx.", "Core", 2024, "9709/31", ["parts", "logarithm", "choice of u"]],
  ["Integration", "Parametric integration", "The curve is given parametrically by x=t²+1 and y=t³. Find the area under the curve between t=1 and t=2.", "Advanced", 2023, "9709/32", ["parametric", "area", "dx/dt"]],
  ["Numerical Methods", "Newton-Raphson method", "Use the Newton-Raphson method with first approximation x=2 to find a second approximation to the root of x³-5x+1=0.", "Core", 2024, "9709/33", ["Newton-Raphson", "iteration", "root"]],
  ["Vectors", "Scalar product", "Find the angle between the vectors 2i-j+2k and i+3j-k.", "Core", 2023, "9709/31", ["dot product", "angle", "vectors"]],
  ["Vectors", "Line intersection", "Two lines are given in vector form. Determine whether they intersect and find the point of intersection if it exists.", "Advanced", 2022, "9709/32", ["simultaneous parameters", "3D lines", "intersection"]],
  ["Complex Numbers", "Modulus-argument form", "Express -1 + √3i in modulus-argument form, giving the argument in radians.", "Core", 2024, "9709/31", ["modulus", "argument", "quadrant"]],
  ["Complex Numbers", "Loci", "The complex number z satisfies |z - (1 - 2i)| = |z + 3i|. Describe the locus of z.", "Advanced", 2023, "9709/33", ["locus", "equidistant", "perpendicular bisector"]],
  ["Hyperbolic Functions", "Inverse hyperbolic functions", "Solve sinh x = 4, giving your answer in logarithmic form.", "Core", 2022, "9709/32", ["inverse hyperbolic", "log form", "sinh"]],
];

const triggers = [
  ["Differential Equations", "dy/dx + Py = Q", "Integrating factor for a first-order linear differential equation.", ["integrating factor", "linear DE"]],
  ["Complex Numbers", "arg(z)", "Complex plane angle geometry; check quadrant before giving the argument.", ["argument", "Argand"]],
  ["Complex Numbers", "|z-a|", "Distance from a fixed complex point; likely circle or locus geometry.", ["modulus", "locus"]],
  ["Differential Equations", "y'' + ay' + by", "Auxiliary equation and complementary function.", ["auxiliary equation", "second-order DE"]],
  ["Integration", "Product involving ln x", "Integration by parts with logarithm as the differentiating factor.", ["parts", "logarithm"]],
  ["Integration", "x multiplied by a function of x²", "Reverse chain rule substitution with inner expression x² or 1+x².", ["substitution", "reverse chain rule"]],
  ["Functions", "Find f^{-1}", "Swap variables, solve for the original input, and preserve domain/range restrictions.", ["inverse", "domain"]],
  ["Series", "(1 + ax)^n where n is fractional or negative", "Binomial expansion with validity condition |ax| < 1.", ["binomial", "validity"]],
  ["Numerical Methods", "Starting with x = a", "Apply the specified iterative formula and quote the requested approximation only.", ["iteration", "approximation"]],
  ["Vectors", "Angle between vectors", "Use scalar product and magnitudes; watch acute/obtuse interpretation.", ["dot product", "angle"]],
  ["Hyperbolic Functions", "cosh²x - sinh²x", "Use the fundamental hyperbolic identity.", ["identity", "hyperbolic"]],
  ["Algebra", "Repeated linear factor in denominator", "Partial fractions need a term for each power of the repeated factor.", ["partial fractions", "repeated factor"]],
];

async function main() {
  await prisma.question.deleteMany();
  await prisma.trigger.deleteMany();

  await prisma.question.createMany({
    data: questions.map(([topic, subtopic, question, difficulty, year, paper, tags]) => ({
      topic: topic as string,
      subtopic: subtopic as string,
      question: question as string,
      difficulty: difficulty as string,
      year: year as number,
      paper: paper as string,
      tags: tags as string[],
    })),
  });

  await prisma.trigger.createMany({
    data: triggers.map(([topic, pattern, thinking, tags]) => ({
      topic: topic as string,
      pattern: pattern as string,
      thinking: thinking as string,
      tags: tags as string[],
    })),
  });
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (error) => {
    console.error(error);
    await prisma.$disconnect();
    process.exit(1);
  });
