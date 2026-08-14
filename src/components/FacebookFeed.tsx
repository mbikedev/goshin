export default function FacebookFeed() {
  const src =
    "https://www.facebook.com/plugins/page.php?href=" +
    encodeURIComponent("https://www.facebook.com/judoclubgoshin") +
    "&tabs=timeline&width=360&height=600&small_header=false&adapt_container_width=true&hide_cover=false&show_facepile=true";

  return (
    <div className="h-full overflow-hidden rounded-xl border border-judo-ink/10 bg-white shadow-sm">
      <p className="border-b border-judo-ink/10 px-4 py-3 text-center text-sm font-bold uppercase tracking-widest text-judo-blue">
        FB &middot; nieuws
      </p>
      <iframe
        title="Facebook feed Judoclub Goshin"
        src={src}
        width="100%"
        height="560"
        style={{ border: "none", overflow: "hidden" }}
        scrolling="no"
        allow="encrypted-media"
      />
    </div>
  );
}
