import { useEffect, useState } from 'react';

const SvgComponent = ({ url, color = 'blue' }) => {
  const [svgContent, setSvgContent] = useState(null);

  useEffect(() => {
    const fetchSVG = async () => {
      const response = await fetch(url);
      const svgText = await response.text();
      const parser = new DOMParser();
      const svgDoc = parser.parseFromString(svgText, 'image/svg+xml');

      svgDoc.querySelectorAll('path').forEach((path) => {
        path.setAttribute('stroke', color);
        path.setAttribute('fill', 'none');
      });

      const serializer = new XMLSerializer();
      setSvgContent(serializer.serializeToString(svgDoc.documentElement));
    };

    fetchSVG();
  }, [url, color]);

  if (!svgContent) return null;

  return <div dangerouslySetInnerHTML={{ __html: svgContent }} />;
};

export default SvgComponent;