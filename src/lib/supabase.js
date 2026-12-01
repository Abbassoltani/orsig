
import { createClient } from "@supabase/supabase-js";

const supabaseUrl='https://cmlvefbmuyskizejenxi.supabase.co'
const publishedKey='sb_publishable_LKhawgnyT2Fz8kw1kWRiTw_nnvaaK00'


export const supabase=createClient( supabaseUrl , publishedKey)