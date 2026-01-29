function scrollToSection(id){
    
    document.getElementById(id).scrollIntoView({
      behavior: 'smooth'
    });
    if (document.getElementById(id).classList.contains(".aboutbutton"))
    {
        const arrowtest = document.querySelector("#scrollarrowab");
        arrowtest.classList.add("showing");
    };
};
document.addEventListener("DOMContentLoaded", () => {

    window.addEventListener("scroll", () => {
    
    const arrow = document.querySelector("#scrollarrowab");
    var h = Math.max(document.documentElement.clientHeight, window.innerHeight || 0);
    var b = (94 * h) / 100
    if (window.scrollY > b) {
        arrow.classList.add("showing");
    }
    else {
        arrow.classList.remove("showing");
    }
    var y = (250 * h) /100;

    if (window.scrollY > y) {
        arrow.classList.add("animating");
    }
    else{
        arrow.classList.remove("animating");
    }
});



  const table = document.querySelector("#tableoskills");
  const bars = document.querySelectorAll(".bar");

  if (table) {
    const aboutobserver = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        bars.forEach(bar => {
          bar.classList.toggle("animated", entry.isIntersecting);
        });
      });
    }, { threshold: 0.6 });

    aboutobserver.observe(table);
  }


  const arrow = document.querySelector("#scrollarrow");
  const projects = document.querySelectorAll(".project");

  if (arrow && projects.length) {
    const scrollob = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
            arrow.classList.add("showing")
        }
        else {
            arrow.classList.remove("showing")
        }


        if (entry.target === projects[projects.length - 1]) {
            arrow.classList.toggle("animating", entry.isIntersecting);
            // make arrow only animate for 6 sec, and then wait 20sec or so and redo
            
        }
      });
    }, { threshold: 0.6});

    projects.forEach(project => scrollob.observe(project));
  }

});
