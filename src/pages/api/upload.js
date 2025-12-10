import formidable from 'formidable';
import fs from 'fs';
import path from 'path';

export const config = {
  api: {
    bodyParser: false, // We let formidable handle parsing
  },
};

export default async function handler(req, res) {
  if (req.method === 'POST') {
    const uploadDir = path.join(process.cwd(), '/public/uploads');

    // Ensure upload folder exists
    if (!fs.existsSync(uploadDir)) {
      fs.mkdirSync(uploadDir, { recursive: true });
    }

    const form = formidable({
      uploadDir: uploadDir,
      keepExtensions: true,
    });

    form.parse(req, (err, fields, files) => {
      if (err) {
        console.error(err);
        return res.status(500).json({ error: 'File upload error' });
      }

      const filePath = `/uploads/${path.basename(files.file[0].filepath)}`;
      res.status(200).json({ fileUrl: filePath });
    });
  } else {
    res.status(405).json({ message: 'Method not allowed' });
  }
}
