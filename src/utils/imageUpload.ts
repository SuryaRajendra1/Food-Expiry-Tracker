// Utility for handling image uploads
// In a production app, you'd integrate with cloud storage like Cloudinary, AWS S3, or Supabase Storage

export interface UploadResult {
  url: string;
  error?: string;
}

export const uploadImage = async (file: File): Promise<UploadResult> => {
  return new Promise((resolve) => {
    const reader = new FileReader();
    
    reader.onload = () => {
      // In a real app, this would upload to cloud storage
      // For demo purposes, we'll use the data URL
      resolve({ url: reader.result as string });
    };
    
    reader.onerror = () => {
      resolve({ url: '', error: 'Failed to read file' });
    };
    
    reader.readAsDataURL(file);
  });
};

// Placeholder images for different food categories
export const getPlaceholderImage = (category: string): string => {
  const placeholders: Record<string, string> = {
    'Fruits': 'https://images.pexels.com/photos/1132047/pexels-photo-1132047.jpeg?auto=compress&cs=tinysrgb&w=400',
    'Vegetables': 'https://images.pexels.com/photos/143133/pexels-photo-143133.jpeg?auto=compress&cs=tinysrgb&w=400',
    'Dairy': 'https://images.pexels.com/photos/236010/pexels-photo-236010.jpeg?auto=compress&cs=tinysrgb&w=400',
    'Meat': 'https://images.pexels.com/photos/361184/asparagus-steak-veal-cutlet-veal-361184.jpeg?auto=compress&cs=tinysrgb&w=400',
    'Fish': 'https://images.pexels.com/photos/725991/pexels-photo-725991.jpeg?auto=compress&cs=tinysrgb&w=400',
    'Grains': 'https://images.pexels.com/photos/209206/pexels-photo-209206.jpeg?auto=compress&cs=tinysrgb&w=400',
    'Beverages': 'https://images.pexels.com/photos/544961/pexels-photo-544961.jpeg?auto=compress&cs=tinysrgb&w=400',
    'Snacks': 'https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg?auto=compress&cs=tinysrgb&w=400',
    'Condiments': 'https://images.pexels.com/photos/1640774/pexels-photo-1640774.jpeg?auto=compress&cs=tinysrgb&w=400',
    'Frozen': 'https://images.pexels.com/photos/2134774/pexels-photo-2134774.jpeg?auto=compress&cs=tinysrgb&w=400',
    'Other': 'https://images.pexels.com/photos/264537/pexels-photo-264537.jpeg?auto=compress&cs=tinysrgb&w=400'
  };

  return placeholders[category] || placeholders['Other'];
};

export const validateImageFile = (file: File): { valid: boolean; error?: string } => {
  const maxSize = 5 * 1024 * 1024; // 5MB
  const allowedTypes = ['image/jpeg', 'image/png', 'image/webp', 'image/gif'];

  if (!allowedTypes.includes(file.type)) {
    return { valid: false, error: 'Please upload a valid image file (JPEG, PNG, WebP, or GIF)' };
  }

  if (file.size > maxSize) {
    return { valid: false, error: 'Image size must be less than 5MB' };
  }

  return { valid: true };
};