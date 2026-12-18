TRAVELMATE CAMBODIA - TEAM GUIDE


FOLDER
  index.html  explore.html  quiz.html  wishlist.html about.html   (the 5 pages)
  template.html        starting point for any new page (copy it, don't edit it)
  css/
    global.css         shared by ALL pages  (colours, fonts, navbar, hero, buttons, cards, footer)
    index.css          home page only
    explore.css        explore page only
    quiz.css           quiz page only
    wishlist.css       wishlist page only
    about.css          about us page only
  js/
  ....


HOW EVERY PAGE LINKS ITS CSS (global first, then its own)
    <link rel="stylesheet" href="css/global.css">
    <link rel="stylesheet" href="css/explore.css">


COLOURS AND FONT (set once, at the top of global.css)
  Forest green --green #1b5e20    Soft orange --orange #e66c2c
  Light beige  --beige #f7f4ee    White --white    Font: Poppins


THE 3 RULES THAT KEEP THE WEBSITE LOOKING THE SAME
  1. Use the same HTML structure. Copy the <header class="navbar"> and
     <footer class="footer"> exactly from template.html

  2. Use the shared class names. 
     - Buttons are .btn + .btn-green / .btn-orange / .btn-outline.
     - Sections are <section class="section"><div class="container">, Cards use .card.
     - Do not invent new colours or fonts: use the variables, e.g. var(--green), var(--orange).

  3. Put styles in the right file:
       - (in the navbar, footer, cards, buttons)?  -> global.css
       - your own css   -> your-page.css
     Never edit another member's page css. If global.css must change, tell the team first.