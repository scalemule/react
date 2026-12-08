import type { CommunityMapArea } from "@scalemule/sdk";

export interface CommunityNeighborhood {
  name: string;
  areaId: string;
  group: string;
}

/** A neighborhood can share its map area with several others. Only real area IDs go to Knowledge. */
export function CommunityAreaSelect({
  areas,
  neighborhoods = [],
  area,
  neighborhood,
  onChange,
  disabled,
}: {
  areas: CommunityMapArea[];
  neighborhoods?: CommunityNeighborhood[];
  area: string;
  neighborhood?: string;
  onChange: (area: string, neighborhood?: string) => void;
  disabled?: boolean;
}) {
  const areaIds = new Set(areas.map((item) => item.id));
  const choices = neighborhoods.filter((item) => areaIds.has(item.areaId));
  const groups = [...new Set(choices.map((item) => item.group))];
  const selected = choices.find(
    (item) => item.name === neighborhood && item.areaId === area,
  );
  return (
    <label>
      {choices.length ? "Neighborhood or map area" : "Community"}
      <select
        name={choices.length ? "areaChoice" : "area"}
        required
        disabled={disabled}
        value={selected ? "place:" + selected.name : area}
        onChange={(event) => {
          const value = event.currentTarget.value;
          const place = choices.find((item) => "place:" + item.name === value);
          onChange(place?.areaId ?? value, place?.name);
        }}
      >
        {groups.map((group) => (
          <optgroup key={group} label={group}>
            {choices
              .filter((item) => item.group === group)
              .map((item) => (
                <option key={item.name} value={"place:" + item.name}>
                  {item.name}
                </option>
              ))}
          </optgroup>
        ))}
        {choices.length ? (
          <optgroup label="Map areas">{areaOptions(areas)}</optgroup>
        ) : (
          areaOptions(areas)
        )}
      </select>
      {choices.length > 0 && <input type="hidden" name="area" value={area} />}
    </label>
  );
}

function areaOptions(areas: CommunityMapArea[]) {
  return areas.map((item) => (
    <option key={item.id} value={item.id}>
      {item.name}
    </option>
  ));
}

export function privateLocationText(street: string, neighborhood?: string) {
  return [street.trim(), neighborhood].filter(Boolean).join(", ");
}
