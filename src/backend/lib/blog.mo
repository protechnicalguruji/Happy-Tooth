import Map "mo:core/Map";
import Types "../types/blog";
import Common "../types/common";
import Iter "mo:core/Iter";

module {
  public type BlogPost = Types.BlogPost;

  public func createPost(
    posts : Map.Map<Common.Id, BlogPost>,
    state : { var nextPostId : Common.Id },
    title : Text,
    content : Text,
    excerpt : Text,
    author : Text,
    publishedAt : Common.Timestamp,
    coverImageUrl : Text,
    tags : [Text],
    published : Bool,
  ) : BlogPost {
    let id = state.nextPostId;
    state.nextPostId += 1;
    let post : BlogPost = {
      id;
      title;
      content;
      excerpt;
      author;
      publishedAt;
      updatedAt = publishedAt;
      coverImageUrl;
      tags;
      published;
    };
    posts.add(id, post);
    post;
  };

  public func getPost(posts : Map.Map<Common.Id, BlogPost>, id : Common.Id) : ?BlogPost {
    posts.get(id);
  };

  public func getPosts(posts : Map.Map<Common.Id, BlogPost>) : [BlogPost] {
    posts.values().toArray();
  };

  public func getPublishedPosts(posts : Map.Map<Common.Id, BlogPost>) : [BlogPost] {
    posts.values().filter(func(p : BlogPost) : Bool { p.published }).toArray();
  };

  public func updatePost(
    posts : Map.Map<Common.Id, BlogPost>,
    id : Common.Id,
    title : Text,
    content : Text,
    excerpt : Text,
    author : Text,
    coverImageUrl : Text,
    tags : [Text],
    published : Bool,
    updatedAt : Common.Timestamp,
  ) : ?BlogPost {
    switch (posts.get(id)) {
      case null null;
      case (?existing) {
        let updated : BlogPost = { existing with title; content; excerpt; author; coverImageUrl; tags; published; updatedAt };
        posts.add(id, updated);
        ?updated;
      };
    };
  };

  public func deletePost(posts : Map.Map<Common.Id, BlogPost>, id : Common.Id) : Bool {
    if (posts.containsKey(id)) {
      posts.remove(id);
      true;
    } else {
      false;
    };
  };
};
