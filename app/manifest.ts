import type { MetadataRoute } from 'next';
export default function manifest(): MetadataRoute.Manifest { return { name:'Explore Bhola', short_name:'Explore Bhola', description:'Discover the island district of Bhola.', start_url:'/', display:'standalone', background_color:'#ffffff', theme_color:'#147b70' }; }
