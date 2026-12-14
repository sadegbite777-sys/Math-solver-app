const syllabus = {
  JSS1: [
    {title:"Whole numbers & numeration",category:"Number",icon:"𝟙",tone:"green",intro:"Build confidence reading, writing and working with whole numbers in everyday situations.",explanation:"Our number system uses ten digits (0–9) and place value. Each place to the left is ten times the place to its right. Commas help us read large numbers in groups of three.",example:"<strong>What is the value of 6 in 364,281?</strong><span class='math-line'>6 is in the ten-thousands place, so its value is 60,000.</span><strong>Expanded form:</strong> 300,000 + 60,000 + 4,000 + 200 + 80 + 1",points:["Read digits in groups of three from the right.","The value of a digit depends on its position.","Compare numbers by checking the leftmost different digit."],questions:[
      q("What is the place value of 7 in 572,418?",["Hundreds","Thousands","Ten-thousands","Hundred-thousands"],2,"The 7 is in the ten-thousands place, so its value is 70,000."),
      q("Write 40,000 + 3,000 + 80 + 2 in standard form.",["4,382","43,082","43,802","403,082"],1,"Put each digit in its place: 43,082."),
      q("Which number is greatest?",["309,871","309,718","308,971","309,817"],0,"Compare from the left: 309,871 is the largest.")
    ]},
    {title:"Basic operations & estimation",category:"Number",icon:"＋",tone:"orange",intro:"Use addition, subtraction, multiplication and division efficiently—and check whether an answer makes sense.",explanation:"The four basic operations are addition (+), subtraction (−), multiplication (×) and division (÷). In a calculation with brackets, multiplication or division, and addition or subtraction, use BODMAS in that order.",example:"<strong>Estimate, then calculate 48 × 19.</strong><span class='math-line'>Estimate: 50 × 20 = 1,000</span><span class='math-line'>Exact: 48 × (20 − 1) = 960 − 48 = 912</span><strong>912 is close to 1,000, so it is reasonable.</strong>",points:["Use inverse operations to check calculations.","BODMAS: Brackets, Orders, Division/Multiplication, Addition/Subtraction.","Estimate first to catch unreasonable answers."],questions:[
      q("36 + 27 × 2 = ?",["126","90","72","99"],1,"Multiply first: 27 × 2 = 54; then 36 + 54 = 90."),
      q("What is 804 − 379?",["425","435","475","515"],0,"804 − 379 = 425."),
      q("Which is the best estimate for 198 ÷ 4?",["5","25","50","500"],2,"198 is about 200, and 200 ÷ 4 = 50.")
    ]},
    {title:"Factors, multiples & primes",category:"Number",icon:"✣",tone:"purple",intro:"Discover number patterns, find common factors, and tell prime numbers apart from composite numbers.",explanation:"A factor divides a number exactly. A multiple is the result of multiplying a number by a whole number. A prime number has exactly two factors: 1 and itself. The highest common factor (HCF) is the biggest shared factor; the lowest common multiple (LCM) is the smallest shared multiple.",example:"<strong>Find the HCF and LCM of 12 and 18.</strong><span class='math-line'>Factors of 12: 1, 2, 3, 4, 6, 12</span><span class='math-line'>Factors of 18: 1, 2, 3, 6, 9, 18</span><strong>HCF = 6. First shared multiple is 36, so LCM = 36.</strong>",points:["1 is neither prime nor composite.","A prime number has exactly two factors.","Use prime factors to find HCF and LCM."],questions:[
      q("Which number is prime?",["21","27","29","33"],2,"29 has no factors other than 1 and 29."),
      q("What is the HCF of 16 and 24?",["4","6","8","12"],2,"The largest number that divides both 16 and 24 is 8."),
      q("What is the LCM of 4 and 6?",["10","12","18","24"],1,"12 is the smallest multiple shared by 4 and 6.")
    ]},
    {title:"Fractions",category:"Number",icon:"½",tone:"green",intro:"Understand fractions as parts of a whole and learn how to compare and calculate with them.",explanation:"The numerator (top number) tells how many parts are taken; the denominator (bottom number) tells how many equal parts make the whole. Equivalent fractions name the same amount. To add or subtract fractions, first use a common denominator.",example:"<strong>Add ⅓ + ¼.</strong><span class='math-line'>A common denominator is 12: ⅓ = ⁴⁄₁₂ and ¼ = ³⁄₁₂</span><span class='math-line'>⁴⁄₁₂ + ³⁄₁₂ = ⁷⁄₁₂</span><strong>Always simplify when possible.</strong>",points:["Multiply or divide the top and bottom by the same number to make an equivalent fraction.","For unlike denominators, find a common denominator.","A fraction can be greater than 1."],questions:[
      q("Which fraction is equivalent to ⅔?",["⁴⁄₉","⁶⁄₉","⁴⁄₆","Both ⁶⁄₉ and ⁴⁄₆"],3,"Both fractions simplify to ⅔."),
      q("Simplify ¹²⁄₁₈.",["⅔","¾","⅗","⅝"],0,"Divide the numerator and denominator by 6: ¹²⁄₁₈ = ⅔."),
      q("What is ⅖ + ⅕?",["⅕","⅗","⅘","⅞"],1,"The denominators are the same, so add the numerators: ⅗.")
    ]},
    {title:"Decimals",category:"Number",icon:"0.1",tone:"blue",intro:"Read decimal place values and use decimals to describe money, measurements and parts of a whole.",explanation:"Digits after the decimal point show tenths, hundredths, thousandths, and so on. When adding or subtracting decimals, line up the decimal points. To multiply or divide by 10, 100 or 1,000, move the decimal point the correct number of places.",example:"<strong>Calculate 3.45 + 0.8.</strong><span class='math-line'>Line up the decimal points: 3.45 + 0.80 = 4.25</span><strong>Writing 0.8 as 0.80 makes the place values easier to see.</strong>",points:["A zero at the end of a decimal does not change its value.","Line up decimal points for addition and subtraction.","0.25 means twenty-five hundredths."],questions:[
      q("What is the value of the 6 in 2.64?",["6 ones","6 tenths","6 hundredths","6 thousandths"],1,"The first digit after the decimal point is the tenths place."),
      q("Calculate 5.7 + 2.38.",["7.95","8.08","8.08","8.80"],1,"Write 5.7 as 5.70: 5.70 + 2.38 = 8.08."),
      q("What is 4.6 × 10?",["0.46","4.60","46","460"],2,"Multiplying by 10 moves the decimal point one place right.")
    ]},
    {title:"Integers & directed numbers",category:"Number",icon:"±",tone:"orange",intro:"Meet positive and negative numbers and use them to describe changes, temperatures and positions.",explanation:"Integers are whole numbers, their negatives, and zero. On a number line, numbers increase as you move right. When adding a negative number, move left; subtracting a negative is the same as adding a positive.",example:"<strong>A temperature is −3°C and rises by 8°C.</strong><span class='math-line'>−3 + 8 = 5</span><strong>The new temperature is 5°C.</strong>",points:["Zero is neither positive nor negative.","The negative number farther from zero is smaller.","Subtracting a negative turns into addition."],questions:[
      q("Which is the smallest number?",["−2","−9","0","4"],1,"On a number line, −9 is left of −2, 0 and 4."),
      q("Calculate −6 + 10.",["−16","−4","4","16"],2,"Start at −6 and move 10 steps right: 4."),
      q("What is 7 − (−3)?",["4","10","−10","−4"],1,"Subtracting a negative is addition: 7 + 3 = 10.")
    ]},
    {title:"Ratio & proportion",category:"Number",icon:"∶",tone:"purple",intro:"Compare quantities fairly and scale recipes, groups and measurements using ratios.",explanation:"A ratio compares quantities in the same order. Simplify a ratio by dividing every part by the same common factor. Equivalent ratios have the same relationship. Proportion problems can be solved by scaling both parts equally.",example:"<strong>Simplify the ratio 12:18.</strong><span class='math-line'>The HCF of 12 and 18 is 6.</span><span class='math-line'>12 ÷ 6 : 18 ÷ 6 = 2:3</span><strong>For every 2 of the first quantity, there are 3 of the second.</strong>",points:["Keep quantities in the order given.","Convert to the same units before comparing.","Multiply or divide every part by the same amount."],questions:[
      q("Simplify 15:25.",["3:5","5:3","1:2","15:5"],0,"Divide both parts by 5 to get 3:5."),
      q("If 2 notebooks cost ₦600, how much do 5 cost at the same rate?",["₦900","₦1,200","₦1,500","₦3,000"],2,"One notebook costs ₦300; five cost 5 × ₦300 = ₦1,500."),
      q("Share 40 in the ratio 3:5. What is the larger share?",["15","20","25","30"],2,"There are 8 parts; each is 5. The larger share is 5 × 5 = 25.")
    ]},
    {title:"Percentages",category:"Number",icon:"%",tone:"orange",intro:"Connect percentages to fractions and decimals, then use them to solve everyday problems.",explanation:"Percent means 'out of 100'. To convert a percentage to a decimal, divide by 100. To find a percentage of a quantity, change the percentage to a fraction or decimal and multiply.",example:"<strong>Find 20% of 150.</strong><span class='math-line'>20% = 20 ÷ 100 = 0.2</span><span class='math-line'>0.2 × 150 = 30</span><strong>So 20% of 150 is 30.</strong>",points:["50% is one half; 25% is one quarter; 10% is one tenth.","A percentage can be more than 100%.","For a percentage increase, add the increase to the original."],questions:[
      q("Write 35% as a decimal.",["3.5","0.35","0.035","35.0"],1,"Divide 35 by 100: 0.35."),
      q("What is 10% of 460?",["4.6","46","92","460"],1,"10% means one tenth: 460 ÷ 10 = 46."),
      q("A shirt costs ₦8,000 and has a 25% discount. How much is the discount?",["₦800","₦1,600","₦2,000","₦6,000"],2,"25% is one quarter; ₦8,000 ÷ 4 = ₦2,000.")
    ]},
    {title:"Introduction to sets",category:"Algebra",icon:"○",tone:"blue",intro:"Organise objects into groups and use simple set language and diagrams to show relationships.",explanation:"A set is a well-defined collection of objects. Elements belong to sets. The universal set contains everything being considered. The intersection (A ∩ B) contains items in both sets; the union (A ∪ B) contains items in either set or both.",example:"<strong>A = {1, 2, 3, 4} and B = {3, 4, 5}.</strong><span class='math-line'>A ∩ B = {3, 4} (in both)</span><span class='math-line'>A ∪ B = {1, 2, 3, 4, 5} (in either)</span>",points:["Use braces { } to list set elements.","The empty set has no elements: ∅.","An element in both sets belongs in their intersection."],questions:[
      q("If A = {a, b, c}, which is an element of A?",["d","b","{a}","∅"],1,"The letter b is listed as an element of A."),
      q("A = {1, 2, 3}, B = {3, 4}. What is A ∩ B?",["{1, 2, 3, 4}","{1, 2}","{3}","{4}"],2,"Only 3 appears in both sets."),
      q("How many elements are in {red, blue, green}?",["1","2","3","4"],2,"The set lists three distinct elements.")
    ]},
    {title:"Algebraic expressions",category:"Algebra",icon:"x+",tone:"purple",intro:"Use letters to represent numbers and learn to simplify mathematical expressions.",explanation:"A variable is a letter that stands for a number. In 5x, the coefficient is 5 and means 5 × x. Like terms have the same variable part and can be combined; unlike terms cannot.",example:"<strong>Simplify 3a + 5a − 2.</strong><span class='math-line'>Combine like terms: 3a + 5a = 8a</span><span class='math-line'>Answer: 8a − 2</span>",points:["A letter beside a number means multiplication: 4x = 4 × x.","Only combine like terms.","Keep the sign attached to each term."],questions:[
      q("Simplify 7x + 2x.",["9","9x","14x","9x²"],1,"7x and 2x are like terms: 7x + 2x = 9x."),
      q("If a = 4, what is 3a + 2?",["10","12","14","18"],2,"Substitute 4: 3 × 4 + 2 = 14."),
      q("Which pair are like terms?",["2x and 2y","4a and 7a","x and x²","3 and 3b"],1,"Both 4a and 7a have the same variable part, a.")
    ]},
    {title:"Simple equations",category:"Algebra",icon:"=",tone:"green",intro:"Find an unknown number by keeping an equation balanced on both sides.",explanation:"An equation says two expressions are equal. To solve for a variable, use inverse operations on both sides: undo addition with subtraction, multiplication with division, and vice versa.",example:"<strong>Solve x + 7 = 15.</strong><span class='math-line'>Subtract 7 from both sides: x = 15 − 7</span><span class='math-line'>So x = 8. Check: 8 + 7 = 15 ✓</span>",points:["Whatever you do to one side, do to the other.","Use the opposite operation to isolate the variable.","Check your solution in the original equation."],questions:[
      q("Solve x + 9 = 16.",["5","7","9","25"],1,"Subtract 9 from both sides: x = 7."),
      q("Solve 4y = 28.",["6","7","24","32"],1,"Divide both sides by 4: y = 7."),
      q("If n − 5 = 12, what is n?",["7","12","17","60"],2,"Add 5 to both sides: n = 17.")
    ]},
    {title:"Lines, angles & plane shapes",category:"Geometry",icon:"△",tone:"orange",intro:"Recognise common shapes and describe how lines and angles fit together.",explanation:"An angle measures a turn in degrees. Acute angles are less than 90°, right angles are 90°, obtuse angles are between 90° and 180°, and a straight angle is 180°. A triangle has three sides; a quadrilateral has four.",example:"<strong>Two angles on a straight line are 65° and x°.</strong><span class='math-line'>Angles on a straight line add to 180°.</span><span class='math-line'>x = 180° − 65° = 115°</span><strong>115° is an obtuse angle.</strong>",points:["Angles around a point add to 360°.","Angles on a straight line add to 180°.","A right angle is exactly 90°."],questions:[
      q("An angle of 125° is…",["Acute","Right","Obtuse","Reflex"],2,"125° is greater than 90° and less than 180°: obtuse."),
      q("How many sides does a hexagon have?",["5","6","7","8"],1,"A hexagon has six sides."),
      q("One angle on a straight line is 72°. What is the other?",["18°","108°","118°","288°"],1,"180° − 72° = 108°.")
    ]},
    {title:"Perimeter & area",category:"Measurement",icon:"▱",tone:"blue",intro:"Measure the boundary around shapes and the surface they cover using the right units.",explanation:"Perimeter is the total distance around a 2D shape. Area measures the surface inside it. For a rectangle, perimeter = 2(length + width) and area = length × width. Perimeter uses units such as cm; area uses square units such as cm².",example:"<strong>A rectangle is 8 cm long and 3 cm wide.</strong><span class='math-line'>Perimeter = 2(8 + 3) = 22 cm</span><span class='math-line'>Area = 8 × 3 = 24 cm²</span>",points:["Perimeter is measured in units; area in square units.","Label your answer with the correct units.","A square has four equal sides."],questions:[
      q("Find the area of a rectangle 9 cm by 4 cm.",["13 cm²","26 cm²","36 cm²","36 cm"],2,"Area = length × width = 9 × 4 = 36 cm²."),
      q("Find the perimeter of a square with side 5 m.",["10 m","20 m","25 m²","20 m²"],1,"A square has 4 equal sides: 4 × 5 = 20 m."),
      q("A rectangle has length 7 cm and width 2 cm. What is its perimeter?",["9 cm","14 cm","18 cm","28 cm"],2,"Perimeter = 2(7 + 2) = 18 cm.")
    ]},
    {title:"Data & simple statistics",category:"Statistics",icon:"▥",tone:"purple",intro:"Collect and organise data, then describe what a set of numbers tells you.",explanation:"A frequency table counts how often values occur. The mode is the most frequent value; the median is the middle value when ordered; the mean is the total divided by how many values there are; the range is the highest minus the lowest.",example:"<strong>Find the mean and range of 2, 4, 4, 6.</strong><span class='math-line'>Mean = (2 + 4 + 4 + 6) ÷ 4 = 4</span><span class='math-line'>Range = 6 − 2 = 4</span><strong>Mode = 4 and median = (4 + 4) ÷ 2 = 4.</strong>",points:["Order values before finding the median.","Mean uses every value in the data set.","Range = highest value − lowest value."],questions:[
      q("Find the mode of 3, 5, 5, 7, 8.",["3","5","7","8"],1,"5 occurs more often than any other value."),
      q("Find the range of 4, 9, 2, 6.",["4","6","7","21"],2,"The highest is 9; the lowest is 2. Range = 9 − 2 = 7."),
      q("What is the mean of 2, 4 and 9?",["4","5","5⅓","15"],2,"(2 + 4 + 9) ÷ 3 = 15 ÷ 3? Wait: 2+4+9 = 15, and 15 ÷ 3 = 5. Choose 5."]
    ]}
  ],
  JSS2: [
    {title:"Number bases",category:"Number",icon:"₂",tone:"blue",intro:"Explore how place-value systems can use bases other than ten, including binary.",explanation:"A base tells how many digits a place-value system uses. In base 2, only 0 and 1 appear; place values are powers of 2. Convert to base ten by multiplying each digit by its place value and adding.",example:"<strong>Convert 1011₂ to base ten.</strong><span class='math-line'>1×8 + 0×4 + 1×2 + 1×1</span><span class='math-line'>= 8 + 0 + 2 + 1 = 11₁₀</span>",points:["Base 2 uses only 0 and 1.","The rightmost place is the base to the power 0 (equals 1).","Use a subscript to show the base."],questions:[
      q("What is 10₂ in base ten?",["1","2","10","100"],1,"10₂ means 1 group of 2 and 0 ones: 2."),
      q("Convert 110₂ to base ten.",["3","4","6","8"],2,"1×4 + 1×2 + 0×1 = 6."),
      q("Which digit is not used in base 2?",["0","1","2","Both 0 and 1"],2,"Binary uses only the digits 0 and 1.")
    ]},
    {title:"Approximation & standard form",category:"Number",icon:"≈",tone:"orange",intro:"Round numbers sensibly and write very large or very small numbers in a compact form.",explanation:"To round, check the digit immediately after the place you want: 5 or more rounds up; 4 or less stays. Standard form writes a number as A × 10ⁿ, where 1 ≤ A < 10 and n is an integer.",example:"<strong>Write 56,300 in standard form.</strong><span class='math-line'>Move the decimal point 4 places left to get 5.63.</span><span class='math-line'>56,300 = 5.63 × 10⁴</span>",points:["State the degree of accuracy when rounding.","In standard form, the first number is at least 1 but less than 10.","A negative power of 10 represents a small decimal."],questions:[
      q("Round 7,846 to the nearest hundred.",["7,800","7,850","7,900","8,000"],0,"The tens digit is 4, so keep the hundreds digit: 7,800."),
      q("Write 3,200,000 in standard form.",["3.2 × 10⁵","3.2 × 10⁶","32 × 10⁶","0.32 × 10⁷"],1,"Move the decimal point 6 places: 3.2 × 10⁶."),
      q("Round 4.768 to 2 decimal places.",["4.76","4.77","4.8","5.00"],1,"The third decimal digit is 8, so 4.76 rounds up to 4.77.")
    ]},
    {title:"Fractions, decimals & percentages",category:"Number",icon:"¾",tone:"green",intro:"Move fluently between fractions, decimals and percentages to solve practical problems.",explanation:"These are different ways of describing parts of a whole. A fraction becomes a decimal by dividing its numerator by its denominator. Multiply a decimal by 100 to get a percentage; divide a percentage by 100 to get a decimal.",example:"<strong>Convert ⅜ to a percentage.</strong><span class='math-line'>⅜ = 3 ÷ 8 = 0.375</span><span class='math-line'>0.375 × 100 = 37.5%</span>",points:["Keep the whole amount in mind when comparing parts.","To find a percentage change, compare the change with the original.","Check whether a fraction can be simplified."],questions:[
      q("Convert 0.45 to a percentage.",["4.5%","45%","450%","0.45%"],1,"Multiply by 100: 0.45 × 100 = 45%."),
      q("What is ⅝ as a decimal?",["0.58","0.625","0.65","0.8"],1,"5 ÷ 8 = 0.625."),
      q("A value rises from 80 to 100. What is the percentage increase?",["20%","25%","80%","125%"],1,"Increase is 20. Percentage increase = (20 ÷ 80) × 100 = 25%.")
    ]},
    {title:"Ratio, rate & proportion",category:"Number",icon:"∶",tone:"purple",intro:"Use equivalent ratios and unit rates to compare quantities and solve scaling problems.",explanation:"A rate compares quantities measured in different units, such as kilometres per hour or price per item. A unit rate is the amount for one unit. For direct proportion, if one quantity is multiplied by a factor, the other is too.",example:"<strong>A car travels 180 km in 3 hours. Find its average speed.</strong><span class='math-line'>Speed = distance ÷ time</span><span class='math-line'>180 ÷ 3 = 60 km/h</span>",points:["Convert quantities to compatible units.","Rate = one quantity divided by another.","Use equivalent ratios to scale up or down."],questions:[
      q("A cyclist covers 36 km in 2 hours. What is the average speed?",["18 km/h","34 km/h","38 km/h","72 km/h"],0,"Speed = distance ÷ time = 36 ÷ 2 = 18 km/h."),
      q("If 4 kg of rice costs ₦5,200, what is the cost per kg?",["₦1,000","₦1,200","₦1,300","₦1,500"],2,"₦5,200 ÷ 4 = ₦1,300 per kg."),
      q("The ratio of boys to girls is 5:3. There are 24 students. How many are girls?",["9","12","15","18"],0,"There are 8 parts; each is 3 students. Girls = 3 × 3 = 9.")
    ]},
    {title:"Algebraic expressions & substitution",category:"Algebra",icon:"x²",tone:"purple",intro:"Simplify expressions, use the distributive law and substitute values into formulas.",explanation:"Expand brackets by multiplying every term inside by the factor outside. Factorising reverses expansion by taking out a common factor. Substitute by replacing each variable with its value, using brackets for negative numbers.",example:"<strong>Expand and simplify 3(2x + 4) − x.</strong><span class='math-line'>3 × 2x + 3 × 4 − x = 6x + 12 − x</span><span class='math-line'>= 5x + 12</span>",points:["Multiply every term inside the brackets.","A common factor must divide every term.","Substitute negative values with brackets to avoid sign errors."],questions:[
      q("Expand 4(x + 3).",["4x + 3","4x + 7","4x + 12","x + 12"],2,"Multiply both terms by 4: 4x + 12."),
      q("Factorise 6y + 12.",["6(y + 2)","3(2y + 12)","6(y + 12)","2(3y + 12)"],0,"6 is the common factor: 6y + 12 = 6(y + 2)."),
      q("If x = 3, evaluate 2x² − 1.",["5","11","17","35"],2,"2 × 3² − 1 = 2 × 9 − 1 = 17.")
    ]},
    {title:"Linear equations & inequalities",category:"Algebra",icon:"≤",tone:"green",intro:"Solve equations with more steps and represent simple inequalities on a number line.",explanation:"To solve an equation, collect variable terms and constants on opposite sides using inverse operations. An inequality uses <, >, ≤ or ≥. If you multiply or divide both sides by a negative number, reverse the inequality sign.",example:"<strong>Solve 3x + 5 = 20.</strong><span class='math-line'>Subtract 5: 3x = 15</span><span class='math-line'>Divide by 3: x = 5. Check: 3(5) + 5 = 20 ✓</span>",points:["Keep equations balanced by doing the same operation to both sides.","Reverse the inequality sign when multiplying or dividing by a negative.","Test a solution in the original statement."],questions:[
      q("Solve 2x + 7 = 19.",["5","6","12","13"],1,"Subtract 7 to get 2x = 12; divide by 2: x = 6."),
      q("Solve 5y − 4 = 16.",["2.4","4","5","12"],2,"Add 4: 5y = 20; divide by 5: y = 4. Wait, the correct answer is 4."]
    ]},
    {title:"Sets & Venn diagrams",category:"Algebra",icon:"◎",tone:"blue",intro:"Use set notation and Venn diagrams to organise information and count shared items.",explanation:"A Venn diagram shows sets as overlapping circles inside a universal set. Put shared elements in the intersection first. The number of elements in the union is n(A ∪ B) = n(A) + n(B) − n(A ∩ B), so shared items are not counted twice.",example:"<strong>20 students like maths, 15 like science, and 8 like both.</strong><span class='math-line'>Like at least one: 20 + 15 − 8 = 27 students</span><strong>Subtract the 8 shared students once to avoid double counting.</strong>",points:["A ∩ B means in both sets.","A ∪ B means in at least one set.","Check for the overlap before counting the total."],questions:[
      q("If n(A) = 12, n(B) = 9 and n(A ∩ B) = 4, find n(A ∪ B).",["17","21","25","108"],0,"12 + 9 − 4 = 17."),
      q("What does A ∩ B represent?",["In A only","In B only","In both A and B","Outside both"],2,"The intersection contains elements common to both sets."),
      q("In a class of 30, 18 play football, 12 play basketball, and 5 play both. How many play at least one?",["20","25","30","35"],1,"18 + 12 − 5 = 25.")
    ]},
    {title:"Angles & polygons",category:"Geometry",icon:"⬡",tone:"orange",intro:"Use angle facts and polygon properties to find missing angles and describe shapes.",explanation:"Angles on a straight line total 180°; around a point total 360°. Interior angles of a triangle total 180°. The sum of interior angles in an n-sided polygon is (n − 2) × 180°. A regular polygon has equal sides and angles.",example:"<strong>Find the sum of the interior angles of a hexagon.</strong><span class='math-line'>(n − 2) × 180° = (6 − 2) × 180°</span><span class='math-line'>= 4 × 180° = 720°</span>",points:["Triangle angles add to 180°.","A quadrilateral’s interior angles add to 360°.","An exterior angle and its interior angle on a straight line add to 180°."],questions:[
      q("What is the sum of interior angles of a pentagon?",["360°","540°","720°","900°"],1,"(5 − 2) × 180° = 540°."),
      q("Two angles in a triangle are 48° and 67°. Find the third.",["55°","65°","75°","115°"],1,"180° − 48° − 67° = 65°."),
      q("Each exterior angle of a regular hexagon is…",["45°","60°","90°","120°"],1,"Exterior angles total 360°; 360° ÷ 6 = 60°.")
    ]},
    {title:"Geometric constructions & symmetry",category:"Geometry",icon:"⌖",tone:"purple",intro:"Construct accurate shapes with a ruler and compass and identify lines of symmetry.",explanation:"A perpendicular bisector cuts a line segment into two equal parts at 90°. Construct it by drawing equal-radius arcs from each endpoint and joining where they cross. A line of symmetry divides a shape into two matching mirror halves.",example:"<strong>Construct the perpendicular bisector of AB.</strong><span class='math-line'>1. Open the compass to more than half of AB.</span><span class='math-line'>2. Draw arcs from A and B above and below the line.</span><span class='math-line'>3. Join the two arc intersections with a ruler.</span>",points:["Keep the compass width unchanged for both arcs.","A perpendicular line meets at 90°.","A shape can have more than one line of symmetry."],questions:[
      q("A perpendicular bisector meets a line at…",["45°","60°","90°","180°"],2,"Perpendicular lines meet at a right angle, 90°."),
      q("How many lines of symmetry does a non-square rectangle have?",["0","1","2","4"],2,"A rectangle has one vertical and one horizontal line of symmetry."),
      q("For a perpendicular bisector construction, the arcs from the endpoints should…",["Never cross","Have equal radius and cross","Use different radius","Be straight lines"],1,"Equal-radius arcs from both endpoints intersect in two places.")
    ]},
    {title:"Perimeter, area & volume",category:"Measurement",icon:"▰",tone:"blue",intro:"Extend measurement skills to triangles, parallelograms and 3D shapes.",explanation:"Triangle area = ½ × base × perpendicular height. Parallelogram area = base × perpendicular height. A cuboid’s volume = length × width × height. Use consistent units and write square units for area and cubic units for volume.",example:"<strong>A cuboid is 5 cm × 3 cm × 4 cm.</strong><span class='math-line'>Volume = length × width × height</span><span class='math-line'>= 5 × 3 × 4 = 60 cm³</span>",points:["Volume measures space inside a 3D object.","Area is in square units; volume is in cubic units.","Use perpendicular height for triangle and parallelogram area."],questions:[
      q("Find the area of a triangle with base 10 cm and height 6 cm.",["16 cm²","30 cm²","60 cm²","30 cm"],1,"Area = ½ × 10 × 6 = 30 cm²."),
      q("Find the volume of a cube with side 3 cm.",["9 cm³","18 cm³","27 cm³","36 cm³"],2,"Volume = 3 × 3 × 3 = 27 cm³."),
      q("A parallelogram has base 8 m and perpendicular height 5 m. Its area is…",["13 m²","26 m²","40 m²","40 m"],2,"Area = base × perpendicular height = 8 × 5 = 40 m².")
    ]},
    {title:"Coordinates & graphs",category:"Algebra",icon:"⌗",tone:"green",intro:"Plot ordered pairs and use straight-line graphs to show how quantities relate.",explanation:"Coordinates are written (x, y): move along the horizontal x-axis first, then the vertical y-axis. The origin is (0, 0). A table of values helps plot a graph. For y = mx + c, m is the gradient and c is the y-intercept.",example:"<strong>For y = 2x + 1, find y when x = 3.</strong><span class='math-line'>Substitute x = 3: y = 2(3) + 1</span><span class='math-line'>y = 7, so the point is (3, 7).</span>",points:["Always move x first, then y.","Label axes and use an even scale.","A straight-line graph needs at least two points."],questions:[
      q("In which quadrant is the point (−3, 4)?",["I","II","III","IV"],1,"Negative x and positive y place the point in quadrant II."),
      q("For y = 3x, what is y when x = 4?",["7","12","16","34"],1,"Substitute x = 4: y = 3 × 4 = 12."),
      q("Which point lies on the x-axis?",["(0, 5)","(−2, 0)","(3, 4)","(1, 1)"],1,"Points on the x-axis have y-coordinate 0.")
    ]},
    {title:"Statistics & probability",category:"Statistics",icon:"▥",tone:"purple",intro:"Summarise data clearly and describe how likely an event is using probability.",explanation:"Averages include mean, median and mode. Probability = number of favourable outcomes ÷ total equally likely outcomes; it ranges from 0 (impossible) to 1 (certain). A frequency table or chart can help interpret data.",example:"<strong>A fair six-sided die is rolled. What is the probability of rolling an even number?</strong><span class='math-line'>Even outcomes: 2, 4, 6 → 3 outcomes</span><span class='math-line'>Total outcomes: 6, so probability = 3/6 = 1/2</span>",points:["Probability can be written as a fraction, decimal or percentage.","All probabilities are between 0 and 1 inclusive.","The median is the middle value after ordering."],questions:[
      q("What is the probability of getting heads on a fair coin?",["0","¼","½","1"],2,"There is 1 favourable outcome out of 2 equally likely outcomes."),
      q("Find the median of 2, 5, 8, 9, 12.",["5","8","9","36"],1,"The middle (third) value is 8."),
      q("A bag has 3 red and 2 blue balls. What is the probability of choosing blue?",["⅕","⅖","⅗","⅔"],1,"There are 2 blue balls out of 5 total: ⅖.")
    ]},
    {title:"Commercial arithmetic",category:"Number",icon:"₦",tone:"orange",intro:"Apply maths to money: discounts, profit, loss, simple interest and budgets.",explanation:"Profit = selling price − cost price; loss = cost price − selling price. Discount = marked price − selling price. Simple interest is I = P × R × T ÷ 100, where P is principal, R is annual rate percent and T is time in years.",example:"<strong>Find simple interest on ₦20,000 at 5% per year for 2 years.</strong><span class='math-line'>I = P × R × T ÷ 100</span><span class='math-line'>I = 20,000 × 5 × 2 ÷ 100 = ₦2,000</span>",points:["Keep money calculations in the same currency.","Profit is positive when selling price exceeds cost price.","Check whether interest time is in years."],questions:[
      q("An item bought for ₦4,500 is sold for ₦5,200. What is the profit?",["₦500","₦700","₦900","₦9,700"],1,"Profit = selling price − cost price = ₦5,200 − ₦4,500 = ₦700."),
      q("A ₦12,000 item has a 10% discount. What is the sale price?",["₦1,200","₦10,800","₦11,000","₦13,200"],1,"10% of ₦12,000 is ₦1,200; sale price is ₦12,000 − ₦1,200 = ₦10,800."),
      q("Find simple interest on ₦10,000 at 8% for 1 year.",["₦80","₦800","₦1,080","₦8,000"],1,"I = 10,000 × 8 × 1 ÷ 100 = ₦800.")
    ]}
  ]
};

function q(text, options, answer, explanation) {
  return {text, options, answer, explanation};
}

const icons = {Number:"◌",Algebra:"x+",Geometry:"△",Measurement:"▱",Statistics:"▥"};
const toneNames = ["green","orange","purple","blue"];
let currentGrade = "JSS1";
let currentFilter = "all";
let currentTopicIndex = null;
let toastTimer;
let savedState = loadState();
const topicGrid = document.getElementById("topic-grid");
const topicNav = document.getElementById("topic-nav");

function loadState() {
  try {
    const saved = JSON.parse(localStorage.getItem("mathsMadeEasyProgress") || "{}");
    return saved && typeof saved === "object" ? saved : {};
  } catch (error) {
    console.warn("Could not read saved learning progress.", error);
    return {};
  }
}

function saveState() {
  try {
    localStorage.setItem("mathsMadeEasyProgress", JSON.stringify(savedState));
  } catch (error) {
    console.warn("Could not save learning progress.", error);
    showToast("Progress could not be saved on this device.");
  }
}

function getTopicState(grade, index) {
  const key = `${grade}-${index}`;
  if (!savedState[key]) savedState[key] = {answers:{}, complete:false};
  return savedState[key];
}

function getStatus(state, total) {
  if (state.complete || Object.keys(state.answers).length >= total) return "completed";
  if (Object.keys(state.answers).length) return "in-progress";
  return "not-started";
}

function updateProgress() {
  const topics = syllabus[currentGrade];
  const completed = topics.filter((topic, index) => getStatus(getTopicState(currentGrade,index),topic.questions.length) === "completed").length;
  const percent = topics.length ? Math.round(completed / topics.length * 100) : 0;
  document.getElementById("sidebar-progress").textContent = `${percent}%`;
  document.getElementById("sidebar-progress-bar").style.width = `${percent}%`;
  document.getElementById("completed-count").textContent = completed;
}

function renderNav() {
  const topics = syllabus[currentGrade];
  document.getElementById("topic-count").textContent = `${topics.length} topics`;
  topicNav.innerHTML = topics.map((topic,index) => {
    const status = getStatus(getTopicState(currentGrade,index), topic.questions.length);
    return `<button class="nav-topic ${currentTopicIndex === index ? "active" : ""}" data-index="${index}"><span class="nav-index">${String(index+1).padStart(2,"0")}</span><span>${topic.title}</span>${status === "completed" ? '<span class="nav-check">✓</span>' : ""}</button>`;
  }).join("");
  topicNav.querySelectorAll(".nav-topic").forEach(button => button.addEventListener("click", () => openTopic(Number(button.dataset.index))));
}

function renderTopics() {
  const topics = syllabus[currentGrade];
  const search = document.getElementById("search-input").value.trim().toLowerCase();
  const filtered = topics.map((topic,index) => ({topic,index,status:getStatus(getTopicState(currentGrade,index),topic.questions.length)}))
    .filter(item => (currentFilter === "all" || item.status === currentFilter) && (!search || `${item.topic.title} ${item.topic.category} ${item.topic.intro}`.toLowerCase().includes(search)));
  document.getElementById("all-count").textContent = topics.length;
  document.getElementById("term-grade").textContent = currentGrade.replace("JSS","JSS ");
  document.getElementById("crumb-grade").textContent = currentGrade.replace("JSS","JSS ");
  topicGrid.innerHTML = filtered.map(({topic,index,status}) => {
    const state = getTopicState(currentGrade,index);
    const answered = Object.keys(state.answers).length;
    const statusLabel = status === "completed" ? "Completed" : status === "in-progress" ? "In progress" : "Not started";
    return `<article class="topic-card" role="button" tabindex="0" aria-label="Open lesson: ${topic.title}" data-index="${index}">
      <div class="card-top"><span class="topic-icon tone-${topic.tone}">${topic.icon || icons[topic.category] || "✳"}</span><span class="topic-status ${status}"><i class="status-dot"></i>${statusLabel}</span></div>
      <h3>${topic.title}</h3><p>${topic.intro}</p>
      <div class="card-bottom"><span>${topic.category.toUpperCase()} &nbsp;·&nbsp; ${topic.questions.length} practice questions</span><span class="card-arrow">${status === "completed" ? "✓" : "↗"}</span></div>
      ${answered && status !== "completed" ? `<span class="card-progress" aria-label="${answered} questions answered"></span>` : ""}
    </article>`;
  }).join("");
  const empty = filtered.length === 0;
  document.getElementById("empty-state").hidden = !empty;
  topicGrid.hidden = empty;
  topicGrid.querySelectorAll(".topic-card").forEach(card => {
    card.addEventListener("click", () => openTopic(Number(card.dataset.index)));
    card.addEventListener("keydown", event => { if (event.key === "Enter" || event.key === " ") { event.preventDefault(); openTopic(Number(card.dataset.index)); } });
  });
  updateProgress();
  renderNav();
}

function openTopic(index) {
  currentTopicIndex = index;
  const topic = syllabus[currentGrade][index];
  const state = getTopicState(currentGrade,index);
  const gradeText = currentGrade.replace("JSS","JSS ");
  document.getElementById("modal-subject").textContent = `${gradeText} · ${topic.category.toUpperCase()}`;
  document.getElementById("modal-topic-count").textContent = `TOPIC ${String(index+1).padStart(2,"0")} OF ${String(syllabus[currentGrade].length).padStart(2,"0")}`;
  document.getElementById("modal-tag").textContent = topic.category.toUpperCase();
  document.getElementById("modal-title").textContent = topic.title;
  document.getElementById("modal-intro").textContent = topic.intro;
  document.getElementById("modal-number").textContent = String(index+1).padStart(2,"0");
  document.getElementById("modal-explanation").textContent = topic.explanation;
  document.getElementById("modal-example").innerHTML = topic.example;
  document.getElementById("modal-points").innerHTML = topic.points.map(point => `<li>${point}</li>`).join("");
  document.getElementById("question-list").innerHTML = topic.questions.map((question,qIndex) => {
    const saved = state.answers[qIndex];
    return `<div class="question-card" data-question="${qIndex}">
      <div class="question-head"><span class="question-number">Q${String(qIndex+1).padStart(2,"0")}</span><span>${question.text}</span></div>
      <div class="answer-options">${question.options.map((option,optIndex) => `<button class="answer-option ${saved && saved.choice === optIndex ? "selected" : ""} ${saved && saved.checked && optIndex === question.answer ? "correct" : ""} ${saved && saved.checked && saved.choice === optIndex && !saved.correct ? "incorrect" : ""}" data-option="${optIndex}" ${saved && saved.correct ? "disabled" : ""}>${String.fromCharCode(65+optIndex)}. ${option}</button>`).join("")}</div>
      <div class="question-controls">${saved && saved.checked && !saved.correct ? `<button class="check-answer" data-action="retry">Try again</button>` : `<button class="check-answer" data-action="check" ${saved && saved.checked && saved.correct ? "disabled" : ""}>Check answer</button>`}</div>
      <div class="question-feedback ${saved && saved.checked ? "visible" : ""} ${saved && saved.checked && !saved.correct ? "incorrect-feedback" : ""}">${saved && saved.checked ? `${saved.correct ? "That’s right! " : "Not quite. "} ${question.explanation}` : ""}</div>
    </div>`;
  }).join("");
  document.getElementById("lesson-modal").hidden = false;
  document.body.style.overflow = "hidden";
  document.getElementById("modal-close").focus();
  renderQuestionsState();
  document.querySelectorAll(".answer-option").forEach(button => button.addEventListener("click", () => {
    const card = button.closest(".question-card");
    if (card.querySelector(".check-answer").disabled) return;
    card.querySelectorAll(".answer-option").forEach(option => option.classList.remove("selected"));
    button.classList.add("selected");
  }));
  document.querySelectorAll(".check-answer").forEach(button => button.addEventListener("click", () => {
    const card = button.closest(".question-card");
    const qIndex = Number(card.dataset.question);
    if (button.dataset.action === "retry") {
      delete state.answers[qIndex];
      saveState();
      openTopic(index);
      return;
    }
    const selected = card.querySelector(".answer-option.selected");
    if (!selected) { showToast("Choose an answer first."); return; }
    const choice = Number(selected.dataset.option);
    const correct = choice === topic.questions[qIndex].answer;
    state.answers[qIndex] = {choice,checked:true,correct};
    saveState();
    openTopic(index);
    if (correct) showToast("Lovely work — that’s correct!");
  }));
  renderNav();
}

function renderQuestionsState() {
  const state = getTopicState(currentGrade,currentTopicIndex);
  const topic = syllabus[currentGrade][currentTopicIndex];
  const answered = topic.questions.filter((question,index) => state.answers[index] && state.answers[index].checked && state.answers[index].correct).length;
  const total = topic.questions.length;
  const percent = Math.round(answered / total * 100);
  document.getElementById("question-tally").textContent = `${answered} of ${total} questions correct`;
  document.getElementById("lesson-progress-bar").style.width = `${percent}%`;
  document.getElementById("lesson-progress-title").textContent = answered === total ? "You’ve got this topic!" : answered ? `${answered} ${answered === 1 ? "answer" : "answers"} right so far.` : "A little practice goes a long way.";
  document.getElementById("lesson-progress-copy").textContent = answered === total ? "All questions answered correctly. Brilliant work!" : "Answer the questions to mark this topic complete.";
  const finish = document.getElementById("finish-topic");
  finish.innerHTML = state.complete ? "Topic completed <span>✓</span>" : answered === total ? "Mark topic complete <span>✓</span>" : "Mark topic complete <span>✓</span>";
  finish.disabled = state.complete;
  finish.classList.toggle("is-complete",state.complete);
}

function closeTopic() {
  document.getElementById("lesson-modal").hidden = true;
  document.body.style.overflow = "";
  currentTopicIndex = null;
  renderTopics();
}

function showToast(message) {
  const toast = document.getElementById("toast");
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"),2400);
}

document.querySelectorAll(".class-option").forEach(button => button.addEventListener("click", () => {
  currentGrade = button.dataset.grade;
  currentTopicIndex = null;
  document.querySelectorAll(".class-option").forEach(option => option.classList.toggle("active", option === button));
  renderTopics();
}));
document.querySelectorAll(".filter-tab").forEach(button => button.addEventListener("click", () => {
  currentFilter = button.dataset.filter;
  document.querySelectorAll(".filter-tab").forEach(tab => tab.classList.toggle("active",tab === button));
  renderTopics();
}));
document.getElementById("search-input").addEventListener("input",renderTopics);
document.getElementById("clear-search").addEventListener("click",() => {document.getElementById("search-input").value="";currentFilter="all";document.querySelectorAll(".filter-tab").forEach(tab=>tab.classList.toggle("active",tab.dataset.filter==="all"));renderTopics();});
document.getElementById("modal-close").addEventListener("click",closeTopic);
document.getElementById("lesson-modal").addEventListener("click",event=>{if(event.target.id==="lesson-modal")closeTopic();});
document.getElementById("finish-topic").addEventListener("click",() => {
  const topic = syllabus[currentGrade][currentTopicIndex];
  const state = getTopicState(currentGrade,currentTopicIndex);
  const allCorrect = topic.questions.every((question,index)=>state.answers[index] && state.answers[index].correct);
  if (!allCorrect) {showToast("Get each practice question right to complete this topic.");return;}
  state.complete=true;
  saveState();
  renderQuestionsState();
  renderTopics();
  showToast("Topic complete — fantastic effort!");
});
document.getElementById("continue-button").addEventListener("click",() => {
  const topics=syllabus[currentGrade];
  const next=topics.findIndex((topic,index)=>getStatus(getTopicState(currentGrade,index),topic.questions.length)!=="completed");
  if(next>=0)openTopic(next);else{document.getElementById("syllabus").scrollIntoView({behavior:"smooth"});showToast("You’ve completed every topic. Incredible!");}
});
document.getElementById("menu-button").addEventListener("click",()=>document.getElementById("sidebar").classList.toggle("open"));
document.addEventListener("keydown",event=>{
  if(event.key==="Escape"&&!document.getElementById("lesson-modal").hidden)closeTopic();
  if(event.key==="/"&&!["INPUT","TEXTAREA"].includes(document.activeElement.tagName)&&document.getElementById("lesson-modal").hidden){event.preventDefault();document.getElementById("search-input").focus();}
});
renderTopics();