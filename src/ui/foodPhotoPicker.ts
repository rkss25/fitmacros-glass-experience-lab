import * as ImagePicker from 'expo-image-picker';

/** Single native photo-library launch owner, shared by camera and Quick Add.
 * A selected image is local input, not a generated nutrition result.
 */
export async function chooseFoodPhotoFromLibrary():Promise<string|null>{
 const result=await ImagePicker.launchImageLibraryAsync({mediaTypes:['images'],quality:.85});
 return result.canceled?null:result.assets[0]?.uri??null;
}
