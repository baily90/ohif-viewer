async function urlToFiles(urls: string[]): Promise<File[]> {
  const files = await Promise.all(
    urls.map(async (url, index) => {
      const response = await fetch(url);
      if (!response.ok) {
        throw new Error(`Failed to fetch ${url}: ${response.status}`);
      }
      const blob = await response.blob();
      const fileName = url.split('/').pop() || `dicom-${index}.dcm`;
      return new File([blob], fileName, { type: 'application/dicom' });
    })
  );
  return files;
}

export default urlToFiles;
