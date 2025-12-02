
import { useState, useEffect } from "react";
import styles from "./BlogPostForm.module.css";


const DEFAULT_POST = {
  title   : "",
  content : "",
  author  : "",
  date    : "",
};


function toTitleCase(str)
{
  return str.replaceAll(/\b(\w)/g,
    (match, offset, string) => { return match.toUpperCase(); });
}


const BlogPostForm = ({post, onSubmit}) => {
  const _post = post !== undefined ? post : DEFAULT_POST;
  
  const fields = Object.keys(_post).map( (key) => {
    const [v, s] = useState(_post[key]);
    return {name: key, value: v, set: s}
  });
  
  /* User Input Error Handling */
  const [errors, setErrors] = useState({});
  
  const handleSubmit = (e) => {
    e.preventDefault();
    
    const newErrors = {};
    for (let field of fields)
    {
      if (!field.value) newErrors[field.name] = "Required";
    }
    if (Object.keys(newErrors).length > 0)
      setErrors(newErrors);
    else
    {
      const out = {};
      for (let field of fields)
        out[field.name] = field.value;
      onSubmit(out);
    }
  };
  
  /* Output HTML */
  const formgroups = fields.map( (field) => {
    let label = toTitleCase(field.name);
    let input = (<input type="text"
                    id={field.name}
                    value={field.value}
                    onChange={(e) => field.set(e.target.value)}
                  />);
    /* Special Fields */
    switch (field.name)
    {
      /* Do not show */
      case "id":
      case "url":
        return;
      
      /* Use textarea for "content" */
      case "content":
        input = (<textarea rows="5"
                  id={field.name}
                  value={field.value}
                  onChange={(e) => field.set(e.target.value)}
                />);
        break;
      
      /* Use datepicker for "date" */
      case "date":
      input = (<input type="date"
                id={field.name}
                value={field.value}
                onChange={(e) => field.set(e.target.value)}
              />);
        label = "Publication date";
        break;
    }
    return (
      <div key={field.name} className={styles.formGroup}>
        <label htmlFor={field.name}>{label}</label>
        {input}
        {errors[field.name] && <p className={styles.error}>{errors[field.name]}</p>}
      </div>
    );
  });
  
  return (
    <form className={styles.BlogPostForm} onSubmit={handleSubmit}>
      {formgroups}
      <button type="submit">{post ? "Update Post" : "Create Post"}</button>
    </form>
  );
};





export default BlogPostForm;
