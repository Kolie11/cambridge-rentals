import "./PropertyAttribute.css";

const PropertyAttribute = ({ text, color = "#444", bold, Icon }) => {
  const style = { color, fontWeight: bold ? "bold" : "normal" };

  return (
    <p
      className="property-attribute"
      style={style}
    >
      {Icon && <Icon size={14} />}{text}
    </p>
  );
};

export default PropertyAttribute;

