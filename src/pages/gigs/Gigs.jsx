import React, { useEffect, useRef, useState } from "react";
import "./Gigs.scss";
import GigCard from "../../components/gigCard/GigCard";
import BudgetSlider from "../../components/budgetSlider/BudgetSlider";
import { useQuery } from "@tanstack/react-query";
import newRequest from "../../utils/newRequest";
import { useLocation } from "react-router-dom";

function Gigs() {
  const [sort, setSort] = useState("sales");
  const [open, setOpen] = useState(false);
  const [budgetRange, setBudgetRange] = useState({ min: 0, max: 1000 });

  const { search } = useLocation();  // To get the current URL search params

  // Extract query parameters from the location search (e.g., "?search=keyword")
  const queryParams = new URLSearchParams(search);
  
  const { isLoading, error, data, refetch } = useQuery({
    queryKey: ["gigs", queryParams, sort, budgetRange],  // Added budgetRange dependency
    queryFn: () => {
      // Construct the query URL with current search, min, max, and sort params
      const url = `/gigs?${queryParams.toString()}&min=${budgetRange.min}&max=${budgetRange.max}&sort=${sort}`;
      return newRequest.get(url).then((res) => res.data);
    },
  });

  // console.log(data);

  const reSort = (type) => {
    setSort(type);
    setOpen(false);
  };

  const handleBudgetChange = (min, max) => {
    setBudgetRange({ min, max });
  };

  const handleBudgetApply = () => {
    refetch();
  };

  useEffect(() => {
    refetch();
  }, [sort, queryParams]); // Refetch when sort or query params change

  return (
    <div className="gigs">
      <div className="container">
        <span className="breadcrumbs">Liverr Graphics & Design</span>
        <h1>AI Artists</h1>
        <p>
          Explore the boundaries of art and technology with Liverr's AI artists
        </p>
        <div className="menu">
          <div className="left">
            <BudgetSlider
              minBudget={budgetRange.min}
              maxBudget={budgetRange.max}
              onBudgetChange={handleBudgetChange}
              onApply={handleBudgetApply}
            />
          </div>
          <div className="right">
            <span className="sortBy">Sort by</span>
            <span className="sortType">
              {sort === "sales" ? "Best Selling" : "Newest"}
            </span>
            <img src="./img/down.png" alt="" onClick={() => setOpen(!open)} />
            {open && (
              <div className="rightMenu">
                {sort === "sales" ? (
                  <span onClick={() => reSort("createdAt")}>Newest</span>
                ) : (
                  <span onClick={() => reSort("sales")}>Best Selling</span>
                )}
                <span onClick={() => reSort("sales")}>Popular</span>
              </div>
            )}
          </div>
        </div>
        <div className="cards">
          {isLoading
            ? "Loading..."
            : error
            ? "Something went wrong!"
            : data.map((gig) => <GigCard key={gig._id} item={gig} />)}
        </div>
      </div>
    </div>
  );
}

export default Gigs;
