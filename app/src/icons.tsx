const P: Record<string, string> = {
  agent: 'M6 9h12v10H6zM12 9V5M12 5h.010M9.500 13v1.500M14.500 13v1.500M3 12v4M21 12v4',
  mobile: 'M7 2h10v20H7zM11 18.500h2',
  cartoon: 'M12 21a8 8 0 1 0 0-16 8 8 0 0 0 0 16M9 12v.500M15 12v.500M9 16q3 2.500 6 0M7 6 4 3M17 6l3-3', home: 'M3 11 12 3l9 8M5 9.5V21h5v-6h4v6h5V9.5', film3d: 'M3 7h13v11H3zM16 11l5-3v9l-5-3M6 4h7', story: 'M5 3h11l3 3v15H5zM9 9h6M9 13h6M9 17h4',
  long: 'M12 21a8 8 0 1 0 0-16 8 8 0 0 0 0 16M12 9v4l3 2M9 2h6',
  picvid: 'M3 5h13v14H3zM3 16l4-4 3 3 2-2 4 4M19 9l3 3-3 3',
  poster: 'M5 3h14v18H5zM8 17h8M9.500 14h5M12 10.500a2.500 2.500 0 1 0 0-5 2.500 2.500 0 0 0 0 5',
  editor: 'M6 9a3 3 0 1 0 0-6 3 3 0 0 0 0 6M6 21a3 3 0 1 0 0-6 3 3 0 0 0 0 6M8.500 7.500 20 18M8.500 16.500 20 6',
  cinema: 'M3 10h18v10H3zM3 10l1-5 17-1 .500 4zM8 5l2 4M13 4.500l2 4',
  characters: 'M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8M4 21c0-4 4-6 8-6s8 2 8 6', animation: 'M4 20 14 10M12 4l1.5 3L17 8.500l-3.500 1.500L12 13l-1.500-3L7 8.500 10.500 7zM18 14l1 2 2 1-2 1-1 2-1-2-2-1 2-1z',
  generate: 'M4 9h16v11H4zM4 9l2-5 15 2-1 3M9 4.500 8 9M14 5l-1 4M11 12.500v4l3.500-2z', convert: 'M4 8h13l-3-3M20 16H7l3 3', player: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18M10 8.500v7l6-3.500z',
  images: 'M4 5h16v14H4zM4 16l5-5 4 4 3-3 4 4M15.5 9.5h.01', audio: 'M9 18V5l11-2v13M9 18a3 3 0 1 1-6 0 3 3 0 0 1 6 0M20 16a3 3 0 1 1-6 0 3 3 0 0 1 6 0', export: 'M12 3v11M8 10l4 4 4-4M4 16v5h16v-5', engines: 'M8 8h8v8H8zM5 5h14v14H5zM9 5V2M15 5V2M9 22v-3M15 22v-3M5 9H2M5 15H2M22 9h-3M22 15h-3', projects: 'M3 6h7l2 2h9v12H3z', settings: 'M4 7h9M17 7h3M4 17h3M11 17h9M15 9.500a2.500 2.500 0 1 0 0-5 2.500 2.500 0 0 0 0 5M9 19.500a2.500 2.500 0 1 0 0-5 2.500 2.500 0 0 0 0 5'
};
export const Icon = ({ n, size = 20 }: { n: string; size?: number }) => <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={P[n]} /></svg>;
