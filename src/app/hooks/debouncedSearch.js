const { useCallback, useEffect, useState } = require("react")

const useDebouncedSearch=(query,delay,fetchapi)=>{
    const [data,setData]=useState(null)
    const [loading,setLoading]=useState(false)

    const fn=useCallback(async ()=>{
        setLoading(true)
        try{
            const data= await fetchapi(query)
            setData(data)
        }
        catch(err){
            console.log(err)
        }
        finally{
            setLoading(false)
        }   
    },[fetchapi,query])

    useEffect(()=>{
        const id=setTimeout(() => {
            fn()
        },delay);
        return ()=>clearTimeout(id)
    },[fn,query,delay])

    return data
}


useEffect(() => {
  const fetchData = async () => {
    const res = await axios.get(api_url);
    setData(res.data);
  };

  const timer = setInterval(fetchData, n);
  return () => clearInterval(timer);
}, [api_url, n]);

