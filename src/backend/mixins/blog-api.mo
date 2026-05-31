import Map "mo:core/Map";
import BlogLib "../lib/blog";
import Common "../types/common";
import Time "mo:core/Time";

mixin (posts : Map.Map<Common.Id, BlogLib.BlogPost>, blogState : { var nextPostId : Common.Id }) {

  public shared func createPost(
    title : Text,
    content : Text,
    excerpt : Text,
    author : Text,
    publishedAt : Common.Timestamp,
    coverImageUrl : Text,
    tags : [Text],
    published : Bool,
  ) : async BlogLib.BlogPost {
    BlogLib.createPost(posts, blogState, title, content, excerpt, author, publishedAt, coverImageUrl, tags, published);
  };

  public query func getPost(id : Common.Id) : async ?BlogLib.BlogPost {
    BlogLib.getPost(posts, id);
  };

  public query func getPosts() : async [BlogLib.BlogPost] {
    BlogLib.getPosts(posts);
  };

  public query func getPublishedPosts() : async [BlogLib.BlogPost] {
    BlogLib.getPublishedPosts(posts);
  };

  public shared func updatePost(
    id : Common.Id,
    title : Text,
    content : Text,
    excerpt : Text,
    author : Text,
    coverImageUrl : Text,
    tags : [Text],
    published : Bool,
  ) : async ?BlogLib.BlogPost {
    let updatedAt : Common.Timestamp = Time.now();
    BlogLib.updatePost(posts, id, title, content, excerpt, author, coverImageUrl, tags, published, updatedAt);
  };

  public shared func deletePost(id : Common.Id) : async Bool {
    BlogLib.deletePost(posts, id);
  };
};
