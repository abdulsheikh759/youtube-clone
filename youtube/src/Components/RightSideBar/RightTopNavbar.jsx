import React from 'react'


 const ButtonsListsTops = [
    { title: "All" },
    { title: "Music" },
    { title: "Gaming" },
    { title: "News" },
    { title: "Movies" },
    { title: "Live" },
    { title: "Fashion & Beauty" },
    { title: "Learning" },
    { title: "Sports" },
    { title: "Comedy" },
    { title: "Song" },
    { title: "Technology" },
    { title: "Travel" },
    { title: "Food" },
    { title: "Science" },
];

 const RightTopNavbar = () => {
    return (
        <div className="mt-1">
            <div className="flex items-center gap-3 overflow-x-auto scrollbar-hide">
                {ButtonsListsTops.map((item, id) => {
                    return (
                        <button 
                            key={id} 
                            className="px-3 py-1 rounded-full bg-gray-200 
                                       hover:bg-gray-300 transition whitespace-nowrap 
                                       font-semibold text-md cursor-pointer"
                        >
                            {item.title}
                        </button>
                    )
                })}
            </div>
        </div>
    )
}

export default RightTopNavbar