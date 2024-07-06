// An element rendering a (possibly non-connected) graph of sites. Depending
// on the structure of input data, it can be used both for domain mode too.
// Taken from the example https://observablehq.com/@d3/disjoint-force-directed-graph/2
// and modified for this app.
// The types are a pain in the ass, so no TS here; it just works, trust me bro

import * as d3 from 'd3'
import React, { useEffect, useRef } from 'react'

function SiteGraphContent({ data, onSelectNode }) {
  const svgRef = useRef()

  // Specify the dimensions of the chart.
  const width = 928
  const height = 680

  useEffect(() => {
    // Specify the color scale.
    const color = d3.scaleOrdinal(d3.schemeCategory10)

    // The force simulation mutates links and nodes, so create a copy
    // so that re-evaluating this cell produces the same result.

    const links = data.links
    const nodes = data.nodes

    // Create a simulation with several forces.
    const simulation = d3
      .forceSimulation(nodes)
      .force(
        'link',
        d3.forceLink(links).id((d) => d.url)
      )
      .force('charge', d3.forceManyBody())
      .force('x', d3.forceX())
      .force('y', d3.forceY())
    for (let i = 0; i < Math.sqrt(nodes.length); i++) simulation.tick()

    // Create the SVG container.
    const svg = d3
      .select(svgRef.current)
      .attr('width', width)
      .attr('height', height)
      .attr('viewBox', [-width / 2, -height / 2, width, height])
      .attr('style', 'max-width: 100%; height: auto;')

    // Remove elements from previous renders
    svg.selectAll('g').remove()
    svg.selectAll('defs').remove()
    svg.append('defs')

    svg
      .select('defs')
      .append('marker')
      .attr('id', 'arrow')
      .attr('viewBox', '0 0 10 10')
      .attr('refX', 16)
      .attr('refY', 5)
      .attr('markerUnits', 'strokeWidth')
      .attr('markerWidth', 4)
      .attr('markerHeight', 10)
      .attr('orient', 'auto')
      .append('path')
      .attr('fill', '#999')
      .attr('d', 'M 0 0 L 10 5 L 0 10 z')

    // Add a line for each link, and a circle for each node.
    const link = svg
      .append('g')
      .attr('stroke', '#999')
      .attr('stroke-opacity', 0.6)
      .selectAll('line')
      .data(links)
      .join('line')
      .attr('stroke-width', 2)
      .attr('marker-end', `url(#arrow)`)

    const node = svg
      .append('g')
      .attr('stroke', '#fff')
      .attr('stroke-width', 1.5)
      .selectAll('circle')
      .data(nodes)
      .join('circle')
      .attr('r', 5)
      .attr('fill', (d) => color(d.group.toString()))

    node.append('title').text((d) => d.url)

    // Add click behavior.
    node.on('click', (_, d) => {
      svg
        .selectAll('circle')
        .attr('fill', (dd) =>
          color((dd.url == d.url ? 3 : dd.group).toString())
        )
      onSelectNode({ ...d })
    })

    // Add a drag behavior.
    node.call(
      d3
        .drag()
        .on('start', dragstarted)
        .on('drag', dragged)
        .on('end', dragended)
    )

    // Set the position attributes of links and nodes each time the simulation ticks.
    simulation.on('tick', () => {
      link
        .attr('x1', (d) => d.source.x)
        .attr('y1', (d) => d.source.y)
        .attr('x2', (d) => d.target.x)
        .attr('y2', (d) => d.target.y)

      node.attr('cx', (d) => d.x).attr('cy', (d) => d.y)
    })

    // Reheat the simulation when drag starts, and fix the subject position.
    function dragstarted(event) {
      if (!event.active) simulation.alphaTarget(0.3).restart()
      event.subject.fx = event.subject.x
      event.subject.fy = event.subject.y
    }

    // Update the subject (dragged node) position during drag.
    function dragged(event) {
      event.subject.fx = event.x
      event.subject.fy = event.y
    }

    // Restore the target alpha so the simulation cools after dragging ends.
    // Unfix the subject position now that it’s no longer being dragged.
    function dragended(event) {
      if (!event.active) simulation.alphaTarget(0)
      event.subject.fx = null
      event.subject.fy = null
    }

    // When this cell is re-run, stop the previous simulation. (This doesn’t
    // really matter since the target alpha is zero and the simulation will
    // stop naturally, but it’s a good practice.)
    // invalidation.then(() => simulation.stop())
  }, [data, onSelectNode])

  return <svg ref={svgRef}></svg>
}

export default SiteGraphContent
