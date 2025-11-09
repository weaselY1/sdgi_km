import formidable from 'formidable';
import fs from 'fs';
import path from 'path';

export const config = {
  api: {
    bodyParser: false, // Disable body parsing by Next.js
  },
};

export default async function handler(req, res) {
  if (req.method === 'POST') {
    const form = formidable({ keepExtensions: true, uploadDir: './public/uploads' });

    form.parse(req, (err, fields, files) => {
      if (err) {
        return res.status(500).json({ error: 'Error parsing the file.' });
      }

      const file = files.file[0];

      const oldPath = file.filepath; // Temporary absolute path
      const newPath = path.resolve('./public/uploads', file.originalFilename); // Absolute path with the original filename

      fs.rename(oldPath, newPath, (err) => {
        if (err) {
          console.error('Error saving the file:', err);
          return res.status(500).json({ error: 'Error saving the file.' });
        }
        return res.status(200).json({ message: 'File uploaded successfully!', filePath: newPath });
      });

      // return res.status(200).json({ message: 'File uploaded successfully!' });
    });
  } else {
    res.setHeader('Allow', ['POST']);
    return res.status(405).json({ message: `Method ${req.method} not allowed` });
  }
}
