'use client';

import { useEffect, useRef, useState } from 'react';
import * as d3 from 'd3';

export default function BubbleChart({ data, margins = { top: 120, bottom: 40, left: 16, right: 16 } }) {
  const svgRef = useRef();
  const [dimensions, setDimensions] = useState({ width: 1200, height: 800 });

  useEffect(() => {
    const updateDimensions = () => {
      setDimensions({
        width: window.innerWidth,
        height: window.innerHeight - 100
      });
    };

    updateDimensions();
    window.addEventListener('resize', updateDimensions);
    return () => window.removeEventListener('resize', updateDimensions);
  }, []);

  useEffect(() => {
    if (!data || data.length === 0) return;

    const svg = d3.select(svgRef.current);
    svg.selectAll("*").remove();

    const { width, height } = dimensions;
    svg.attr("width", width).attr("height", height);

    const defs = svg.append("defs");
    
    const maxStakingAmount = 1000000000;
    
    data.forEach((d, i) => {
      const intensity = Math.min(d.stakingAmount / maxStakingAmount, 1);
      const grad = defs.append("radialGradient").attr("id", `bubbleGrad${i}`);
      
      const darkGreen = d3.interpolateRgb("#0a1510", "#0f2a18")(intensity);
      const midGreen = d3.interpolateRgb("#0f2b1b", "#1a4a2f")(intensity);
      const brightGreen = d3.interpolateRgb("#144c2b", "#28a745")(intensity);
      const edgeGreen = d3.interpolateRgb("#175b31", "#32cd32")(intensity);
      
      grad.append("stop").attr("offset", "0%").attr("stop-color", darkGreen);
      grad.append("stop").attr("offset", "60%").attr("stop-color", midGreen);
      grad.append("stop").attr("offset", "85%").attr("stop-color", brightGreen);
      grad.append("stop").attr("offset", "100%").attr("stop-color", edgeGreen);
    });

    const radiusScale = d3.scaleSqrt()
      .domain(d3.extent(data, d => d.stakingAmount))
      .range([18, Math.min(width, height) * 0.16]);

    const nodes = data.map((d, i) => ({
      ...d,
      id: i,
      radius: radiusScale(d.stakingAmount),
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.8,
      vy: (Math.random() - 0.5) * 0.8,
      tx: Math.random() * width,
      ty: Math.random() * height
    }));

    const simulation = d3.forceSimulation(nodes)
      .alpha(1)
      .alphaTarget(0.01)
      .velocityDecay(0.06)
      .force("charge", d3.forceManyBody().strength(-5))
      .force("collision", d3.forceCollide().radius(d => d.radius + 2).iterations(2));

    const node = svg.selectAll(".bubble")
      .data(nodes)
      .enter().append("g")
      .attr("class", "bubble");

    node.insert("circle", ":first-child")
      .attr("r", d => d.radius)
      .style("fill", "none")
      .style("stroke", d => {
        const intensity = Math.min(d.stakingAmount / maxStakingAmount, 1);
        return d3.interpolateRgb("#00ff66", "#32ff32")(intensity);
      })
      .style("stroke-width", d => {
        const intensity = Math.min(d.stakingAmount / maxStakingAmount, 1);
        return 1 + intensity * 7;
      })
      .style("opacity", d => {
        const intensity = Math.min(d.stakingAmount / maxStakingAmount, 1);
        return 0.7 + intensity * 0.3;
      });

    node.append("circle")
      .attr("r", d => d.radius)
      .style("fill", (d, i) => `url(#bubbleGrad${i})`)
      .style("fill-opacity", 0.98)
      .style("stroke", "#0c1a12")
      .style("stroke-opacity", 0.4)
      .style("stroke-width", 2)
      .style("cursor", "pointer")
      .on("mouseover", function(event, d) {
        d3.select(this)
          .transition()
          .duration(200)
          .style("stroke-opacity", 0.6)
          .attr("r", d.radius * 1.02);
      })
      .on("mouseout", function(event, d) {
        d3.select(this)
          .transition()
          .duration(200)
          .style("stroke-opacity", 0.4)
          .attr("r", d.radius);
      });

    node.append("circle")
      .attr("r", d => d.radius + 2)
      .style("fill", "none")
      .style("stroke", d => {
        const intensity = Math.min(d.stakingAmount / maxStakingAmount, 1);
        return d3.interpolateRgb("#00ff66", "#39ff14")(intensity);
      })
      .style("stroke-width", d => {
        const intensity = Math.min(d.stakingAmount / maxStakingAmount, 1);
        return 8 + intensity * 6;
      })
      .style("opacity", d => {
        const intensity = Math.min(d.stakingAmount / maxStakingAmount, 1);
        return 0.4 + intensity * 0.4;
      })
      .style("filter", "blur(12px)");

    const formatAddress = (addr) => `${addr.slice(0, 4)}...${addr.slice(-4)}`;
    
    const formatAmount = (amount) => {
      if (amount >= 1000000) return `${(amount / 1000000).toFixed(1)}M`;
      if (amount >= 1000) return `${(amount / 1000).toFixed(1)}K`;
      return amount.toString();
    };

    node.append("text")
      .attr("text-anchor", "middle")
      .attr("dy", "-0.2em")
      .style("font-family", "Arial, sans-serif")
      .style("font-size", d => Math.min(d.radius / 1.7, 38) + "px")
      .style("font-weight", 800)
      .style("fill", "#ffffff")
      .style("paint-order", "stroke")
      .style("stroke", "#000")
      .style("stroke-width", 2)
      .style("pointer-events", "none")
      .text(d => formatAddress(d.publicKey));

    

    node.append("text")
      .attr("text-anchor", "middle")
      .attr("dy", "1.9em")
      .style("font-family", "'Press Start 2P', system-ui, monospace")
      .style("font-size", d => Math.min(d.radius / 3.8, 16) + "px")
      .style("font-weight", 700)
      .style("fill", "#c0c0c0")
      .style("pointer-events", "none")
      .text(d => `${formatAmount(d.stakingAmount)} SOL`);

    const drag = d3.drag()
      .on("start", (event, d) => {
        if (!event.active) simulation.alphaTarget(0.12).restart();
        d.fx = d.x;
        d.fy = d.y;
        d.dragPrevX = event.x;
        d.dragPrevY = event.y;
      })
      .on("drag", (event, d) => {
        const left = margins.left + d.radius;
        const right = width - margins.right - d.radius;
        const top = margins.top + d.radius;
        const bottom = height - margins.bottom - d.radius;
        d.fx = Math.max(left, Math.min(right, event.x));
        d.fy = Math.max(top, Math.min(bottom, event.y));
        const ddx = event.x - d.dragPrevX;
        const ddy = event.y - d.dragPrevY;
        d.vx = ddx * 0.15;
        d.vy = ddy * 0.15;
        d.dragPrevX = event.x;
        d.dragPrevY = event.y;
      })
      .on("end", (event, d) => {
        if (!event.active) simulation.alphaTarget(0.01);
        d.fx = null;
        d.fy = null;
      });

    node.call(drag);

    simulation.on("tick", () => {
      const left = margins.left;
      const right = width - margins.right;
      const top = margins.top;
      const bottom = height - margins.bottom;

      const t = Date.now() * 0.0015;
      nodes.forEach(n => {
        const flowX = Math.sin((n.y * 0.012) + t * 1.7) * 0.08 + Math.cos((n.x * 0.009) - t * 1.3) * 0.05;
        const flowY = Math.cos((n.x * 0.01) + t * 1.2) * 0.06 + Math.sin((n.y * 0.008) - t * 1.6) * 0.05;
        n.vx += flowX * (1 / Math.sqrt(n.radius));
        n.vy += flowY * (1 / Math.sqrt(n.radius));

        n.vy += Math.sin(t + n.id) * 0.005;

        n.vx *= 0.995;
        n.vy *= 0.995;

        if (n.x - n.radius <= left) {
          n.x = left + n.radius;
          n.vx = Math.abs(n.vx) * 0.95;
        } else if (n.x + n.radius >= right) {
          n.x = right - n.radius;
          n.vx = -Math.abs(n.vx) * 0.95;
        }

        if (n.y - n.radius <= top) {
          n.y = top + n.radius;
          n.vy = Math.abs(n.vy) * 0.95;
        } else if (n.y + n.radius >= bottom) {
          n.y = bottom - n.radius;
          n.vy = -Math.abs(n.vy) * 0.95;
        }
      });
      node.attr("transform", d => `translate(${d.x},${d.y})`);
    });

    return () => simulation.stop();
  }, [data, dimensions]);

  return (
    <div style={{ 
      width: '100%',
      height: '100vh',
      background: '#1a1a1a',
      overflow: 'hidden'
    }}>
      <svg 
        ref={svgRef}
        style={{ 
          display: 'block',
          background: '#1a1a1a'
        }}
      />
    </div>
  );
}
