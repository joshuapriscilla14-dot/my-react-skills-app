import React, { useState } from 'react';

function SkillsList(props) {
  const skills = props.skills;
  const setSkills = props.setSkills;
  const [newSkill, setNewSkill] = useState('');
  const [message, setMessage] = useState('');

  function removeSkill(skillToRemove) {
    const updatedSkills = skills.filter(function (skill) {
      return skill !== skillToRemove;
    });
    setSkills(updatedSkills);
  }

  function addSkill() {
    const trimmed = newSkill.trim();
    if (trimmed === '') {
      return;
    }

    const alreadyThere = skills.some(function (skill) {
      return skill.toLowerCase() === trimmed.toLowerCase();
    });

    if (alreadyThere) {
      setMessage(trimmed + ' is already in your list.');
      return;
    }

    setSkills([...skills, trimmed]);
    setNewSkill('');
    setMessage('');
  }

  return (
    <div>
      <h2>My Skills</h2>
      <input
        type="text"
        value={newSkill}
        onChange={function (event) {
          setNewSkill(event.target.value);
          setMessage('');
        }}
        placeholder="Add a new skill"
      />
      <button onClick={addSkill}>Add</button>

      {message && <p>{message}</p>}
      {skills.length === 0 && <p>No skills yet. Add one above!</p>}

      <ul>
        {skills.map(function (skill) {
          return (
            <li key={skill}>
              {skill}
              <button
                onClick={function () {
                  removeSkill(skill);
                }}
              >
                Remove
              </button>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

export default SkillsList;
