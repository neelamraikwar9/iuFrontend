import { useState, useEffect } from "react";
import "./styles.css";
import axios from "axios";

export default function App() {
  const [image, setImage] = useState(null);
  const [message, setMessage] = useState("");
  const [uploadedImageUrl, setUploadedImageUrl] = useState("");
  const [images, setImages] = useState([]);

  //suppose I want to show all the images uploaded on my db. so we to write fetch call here and in the backend we have to write get call.
  useEffect(() => {
    const fetchImages = async () => {
      try {
        const response = await axios.get("https://iu-apis-b-hvhl.vercel.app/images");
        if(response.data) {
          setImages(response.data);
        } else {
          setImages("No images yet");
        }
      } catch (error) {
        console.error(error);
        setMessage("Failed to load images");
      }
    };
    
    fetchImages();
  }, []); // once the page refereshes we want to fetch all the images. at that time only.

  const handleImageUpload = (event) => {
    setImage(event.target.files[0]);
  };

  const handleUpload = async () => {
    if (!image) {
      setMessage("Please select an image to upload");
      return;
    }

    const formData = new FormData(); //this is provided by browser api so we r instantiating this form data. it will create an object and to this obj we will append the image that will be selecting.

    formData.append("image", image); // we can use this to send it to backend.

    try {
      const response = await axios.post(
        "https://iu-apis-b-hvhl.vercel.app/upload",
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data", // it is predifined. it just mean is a form data.
          },
        },
      );

      setUploadedImageUrl(response.data.imageUrl);
      setMessage("Image uploaded successfully");
    } catch (error) {
      console.error(error);
      setMessage("Image upload failed.");
    }
  };
  return (
    <div className="App">
      <div>
        <h2>Image Uploader</h2>
        <input type="file" onChange={handleImageUpload} />
        <button onClick={handleUpload}>Upload</button>
        <p>{message}</p>
      </div>

      {uploadedImageUrl && (
        <div>
          <h3>Uploaded Image: </h3>
          <img src={uploadedImageUrl} alt="Uploaded Image" />
        </div>
      )}

      <div>
        <h3>All Uploaded Images</h3>
        {images.length > 0 ? (
          images.map((img, index) => (
            <img src={img.imageUrl} alt={`Image${index}`} style={{width: '100px', height: "100px", margin: "10px", objectFit: "cover"}} />
          ))
        ) : (
          <p>No image found.</p>
        )}
      </div>
    </div>
  );
}
