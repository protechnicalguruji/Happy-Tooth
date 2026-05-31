import Common "common";

module {
  public type BlogPost = {
    id : Common.Id;
    title : Text;
    content : Text;
    excerpt : Text;
    author : Text;
    publishedAt : Common.Timestamp;
    updatedAt : Common.Timestamp;
    coverImageUrl : Text;
    tags : [Text];
    published : Bool;
  };
};
