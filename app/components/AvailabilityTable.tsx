import { availability } from "../lib/availability";
export default function AvailabilityTable() {
  return (
    <div className="table-scroll">
      <table>
        <caption className="sr-only">
          Private software qualification references and public availability
        </caption>
        <thead>
          <tr>
            <th scope="col">Capability</th>
            <th scope="col">Status</th>
            <th scope="col">What this means</th>
          </tr>
        </thead>
        <tbody>
          {availability.map(([name, status, detail]) => (
            <tr key={name}>
              <th scope="row">{name}</th>
              <td>{status}</td>
              <td>{detail}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
