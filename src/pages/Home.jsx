import "../App.css";
import useDataFilter from "../hooks/useDataFilter";

export default function Home() {
  const { province, regency, district } = useDataFilter();

  return (
    <>
      <div className="text-center space-y-12">
        {province && (
          <>
            <div className="mb-20">
              <p className="text-blue-400 uppercase tracking-widest text-sm">
                Provinsi
              </p>
              <h1 className="text-5xl font-bold">{province.name}</h1>
            </div>
          </>
        )}

        {regency && (
          <div className="mb-20">
            <p className="text-blue-400 uppercase tracking-widest text-sm">
              Kota / Kabupaten
            </p>
            <h1 className="text-5xl font-bold">{regency.name}</h1>
          </div>
        )}

        {district && (
          <div>
            <p className="text-blue-400 uppercase tracking-widest text-sm">
              Kecamatan
            </p>
            <h1 className="text-5xl font-bold">{district.name}</h1>
          </div>
        )}
      </div>
    </>
  );
}
