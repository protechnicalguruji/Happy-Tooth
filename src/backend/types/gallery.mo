import Common "common";

module {
  public type GalleryItem = {
    id : Common.Id;
    title : Text;
    beforeImageUrl : Text;
    afterImageUrl : Text;
    treatment : Text;
    description : Text;
  };
};
