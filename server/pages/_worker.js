/* https://gravmont.pages.dev : pages and pictures are plain files here. Everything else goes to the gym-community Worker, which runs next to the database. */
export default{fetch:(r,env)=>env.APP.fetch(r)};
