/* The address used for a few hours on 1 January 2027. It only sends people on. */
export default{fetch:r=>{const u=new URL(r.url);return Response.redirect('https://gravmont.pages.dev'+u.pathname+u.search,302)}};
