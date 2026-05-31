import Types "../types/gallery";

module {
  public type GalleryItem = Types.GalleryItem;

  public func getGalleryItems() : [GalleryItem] {
    [
      {
        id = 0;
        title = "Complete Smile Transformation";
        beforeImageUrl = "https://images.unsplash.com/photo-1606811841689-23dfddce3e95?w=400&q=80";
        afterImageUrl = "https://images.unsplash.com/photo-1588776814546-daab30f310ce?w=400&q=80";
        treatment = "Smile Design";
        description = "Full smile makeover combining veneers and gum contouring for a Hollywood smile.";
      },
      {
        id = 1;
        title = "Dazzling Whitening Results";
        beforeImageUrl = "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400&q=80";
        afterImageUrl = "https://images.unsplash.com/photo-1598300042247-d088f8ab3a91?w=400&q=80";
        treatment = "Teeth Whitening";
        description = "Professional in-clinic whitening achieving 8 shades brighter in a single session.";
      },
      {
        id = 2;
        title = "Invisible Alignment Journey";
        beforeImageUrl = "https://images.unsplash.com/photo-1579684385127-1ef15d508118?w=400&q=80";
        afterImageUrl = "https://images.unsplash.com/photo-1629909613654-28e377c37b09?w=400&q=80";
        treatment = "Clear Aligners";
        description = "Crowded teeth corrected discreetly over 9 months with premium clear aligners.";
      },
      {
        id = 3;
        title = "Permanent Implant Solution";
        beforeImageUrl = "https://images.unsplash.com/photo-1609840114035-3c981b782dfe?w=400&q=80";
        afterImageUrl = "https://images.unsplash.com/photo-1544717305-2782549b5136?w=400&q=80";
        treatment = "Dental Implants";
        description = "Single tooth implant restoring full function and natural aesthetics permanently.";
      },
      {
        id = 4;
        title = "Precision Braces Correction";
        beforeImageUrl = "https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=400&q=80";
        afterImageUrl = "https://images.unsplash.com/photo-1602079625888-f2c93e6c04e9?w=400&q=80";
        treatment = "Teeth Braces";
        description = "Severe misalignment corrected over 18 months with advanced ceramic braces.";
      },
      {
        id = 5;
        title = "Porcelain Veneer Elegance";
        beforeImageUrl = "https://images.unsplash.com/photo-1486825586573-7131f7991bdd?w=400&q=80";
        afterImageUrl = "https://images.unsplash.com/photo-1571091655789-405eb7a3a3a8?w=400&q=80";
        treatment = "Veneers";
        description = "Ultra-thin porcelain veneers applied to six front teeth for a flawless natural look.";
      },
    ];
  };
};
